#!/usr/bin/env python3
"""Build and query a local semantic index of the working tree."""

import argparse
import json
import os
from pathlib import Path
import sqlite3
import subprocess
import sys

from fastembed import TextEmbedding


ROOT = Path(__file__).resolve().parent.parent
INDEX_DIR = ROOT / ".semantic-index"
DATABASE = INDEX_DIR / "index.sqlite3"
MODEL = "BAAI/bge-small-en-v1.5"
EXTENSIONS = {
    ".c", ".cc", ".cpp", ".cs", ".css", ".go", ".h", ".html", ".java",
    ".js", ".json", ".jsx", ".md", ".mjs", ".py", ".rs", ".scss", ".sh",
    ".sql", ".ts", ".tsx", ".txt", ".xml", ".yaml", ".yml",
}
LOCKFILES = {"package-lock.json", "pnpm-lock.yaml", "yarn.lock"}
CHUNK_SIZE = 1000


def files():
    result = subprocess.run(
        ["git", "-C", str(ROOT), "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        check=True,
        stdout=subprocess.PIPE,
    )
    for name in sorted(set(os.fsdecode(path) for path in result.stdout.split(b"\0") if path)):
        path = ROOT / name
        if (path.suffix.lower() not in EXTENSIONS or path.name in LOCKFILES
                or path.is_symlink() or not path.is_file()):
            continue
        yield name, path


def chunks(text):
    parts = []
    length = 0
    start = end = 0
    for number, line in enumerate(text.splitlines(keepends=True), 1):
        for offset in range(0, len(line), CHUNK_SIZE):
            part = line[offset:offset + CHUNK_SIZE]
            if parts and length + len(part) > CHUNK_SIZE:
                yield start, end, "".join(parts)
                parts, length = [], 0
            if not parts:
                start = number
            parts.append(part)
            length += len(part)
            end = number
    if parts:
        yield start, end, "".join(parts)


def embedding_model():
    INDEX_DIR.mkdir(exist_ok=True)
    return TextEmbedding(model_name=MODEL, cache_dir=str(INDEX_DIR / "models"))


def build_index():
    entries = []
    file_count = 0
    for name, path in files():
        text = path.read_text(encoding="utf-8")
        file_count += 1
        entries.extend((name, start, end, content) for start, end, content in chunks(text))
    if not entries:
        raise ValueError("No indexable content found.")

    model = embedding_model()
    vectors = model.embed((entry[3] for entry in entries))
    with sqlite3.connect(DATABASE) as db:
        db.execute("CREATE TABLE IF NOT EXISTS metadata (model TEXT NOT NULL)")
        db.execute(
            "CREATE TABLE IF NOT EXISTS chunks "
            "(path TEXT NOT NULL, start_line INTEGER NOT NULL, end_line INTEGER NOT NULL, "
            "content TEXT NOT NULL, embedding TEXT NOT NULL)"
        )
        db.execute("DELETE FROM metadata")
        db.execute("DELETE FROM chunks")
        db.execute("INSERT INTO metadata VALUES (?)", (MODEL,))
        for entry, vector in zip(entries, vectors, strict=True):
            db.execute("INSERT INTO chunks VALUES (?, ?, ?, ?, ?)", (*entry, json.dumps(vector.tolist())))
    print(f"Indexed {file_count} files and {len(entries)} chunks in {DATABASE}")


def search(query, limit):
    if not DATABASE.is_file():
        raise FileNotFoundError("No index found. Run the index command first.")
    model = embedding_model()
    vector = next(model.query_embed([query]))
    with sqlite3.connect(DATABASE) as db:
        row = db.execute("SELECT model FROM metadata").fetchone()
        if not row or row[0] != MODEL:
            raise ValueError("Index model does not match the configured model. Rebuild the index.")
        results = []
        for path, start, end, content, encoded in db.execute(
            "SELECT path, start_line, end_line, content, embedding FROM chunks"
        ):
            stored = json.loads(encoded)
            if len(stored) != len(vector):
                raise ValueError("Index vector dimensions do not match the model. Rebuild the index.")
            score = sum(float(a) * b for a, b in zip(vector, stored, strict=True))
            results.append((score, path, start, end, content))
    for score, path, start, end, content in sorted(results, reverse=True)[:limit]:
        print(f"\n{path}:{start}-{end} (score: {score:.3f})\n{content.rstrip()}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("index", help="rebuild the index from the current working tree")
    search_parser = commands.add_parser("search", help="search the saved index")
    search_parser.add_argument("query")
    search_parser.add_argument("--limit", type=int, default=5)
    args = parser.parse_args()
    if args.command == "index":
        build_index()
    else:
        if args.limit < 1 or not args.query.strip():
            parser.error("search requires a nonempty query and a positive limit")
        search(args.query, args.limit)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, sqlite3.Error, subprocess.CalledProcessError) as error:
        print(f"Semantic search failed: {error}", file=sys.stderr)
        sys.exit(1)
