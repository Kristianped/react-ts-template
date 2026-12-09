# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Local semantic code search

The index is generated locally using FastEmbed's `BAAI/bge-small-en-v1.5`
model. The first run downloads the model; source code is not uploaded.

```sh
python3 -m venv .semantic-index/env
.semantic-index/env/bin/pip install -r scripts/semantic-requirements.txt
.semantic-index/env/bin/python scripts/semantic_search.py index
.semantic-index/env/bin/python scripts/semantic_search.py search "navigation components"
```

If Python's `venv` support is unavailable, an installed `uv` can instead create
the environment with `uv venv .semantic-index/env` and install the requirements
with `uv pip install --python .semantic-index/env/bin/python -r scripts/semantic-requirements.txt`.

The index includes Git-tracked and non-ignored untracked source, configuration,
and documentation files, including uncommitted changes. Dependencies, build
outputs, Git-ignored files, and lockfiles are excluded. Results include file
and line ranges. Re-run `index` after edits; searches use the last saved index.
The model cache, Python environment, and SQLite index live in `.semantic-index/`
and are not committed.
