#!/usr/bin/env bash

CURRENT_DIR=$(pwd)
directories=()
INDEX_DIR=".semantic-index"
PYTHON_EXECUTABLE=""

_find_bin_dir() {
  if [ -d "$INDEX_DIR/env/Scripts" ]; then
    # Windows
    PYTHON_EXECUTABLE="$INDEX_DIR/env/Scripts/python.exe"
  else
    # Linux / MacOS
    PYTHON_EXECUTABLE="$INDEX_DIR/env/bin/python"
  fi
}

_usage() {
  cat <<\EOF
  Do a semantic search

  Usage: search [options...] <folders>
  -h, --help               - Shows this text
EOF
}

_parse_args() {
  if [ $# -eq 0 ]; then
    _usage
    exit 0
  fi

  local i
  for i in "$@"; do
    case $i in
      -h|--help)
        _usage
        exit 0 ;;
      -*)
        echo "Unknown option: $1"
        exit 1 ;;
      *)
        directories+=("$1")
        shift ;;
      esac
  done

  if [ ${#directories[@]} -eq 0 ]; then
    echo "No packages provided"
    exit 1
  fi
}

_parse_args "$@"

if cd "$CURRENT_DIR" >/dev/null 2>&1; then
  _find_bin_dir
  "$PYTHON_EXECUTABLE" scripts/semantic_search.py search "\"${directories[*]}\"" --limit 20
  cd - >/dev/null 2>&1 || return 1
else
  exit 1
fi
