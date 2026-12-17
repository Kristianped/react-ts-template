#!/usr/bin/env bash

CURRENT_DIR=$(pwd)
INDEX_DIR=".semantic-index"
PYTHON_EXECUTABLE=""
PIP_EXECUTABLE=""

_find_bin_dir() {
  if [ -d "$INDEX_DIR/env/Scripts" ]; then
    # Windows
    PYTHON_EXECUTABLE="$INDEX_DIR/env/Scripts/python.exe"
    PIP_EXECUTABLE="$INDEX_DIR/env/Scripts/pip.exe"
  else
    # Linux / MacOS
    PYTHON_EXECUTABLE="$INDEX_DIR/env/bin/python"
    PIP_EXECUTABLE="$INDEX_DIR/env/bin/pip"
  fi
}

if cd "$CURRENT_DIR" >/dev/null 2>&1; then
  _find_bin_dir

  if [ -d "$INDEX_DIR" ]; then
    echo "Updating semantic index..."
    "$PYTHON_EXECUTABLE" scripts/semantic_search.py index
  else
    echo "Creating semantic index..."
    python3 -m venv .semantic-index/env
    "$PIP_EXECUTABLE" install -r scripts/semantic-requirements.txt
    "$PYTHON_EXECUTABLE" scripts/semantic_search.py index
  fi
  cd - >/dev/null 2>&1 || return 1
else
  exit 1
fi
