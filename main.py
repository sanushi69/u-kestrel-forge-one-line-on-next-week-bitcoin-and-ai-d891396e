#!/usr/bin/env python3
"""One Line on Next Week: Bitcoin and AI Agents — entry program.

Writes a single prediction line (at most 280 characters) to
/output/entry.txt. The line is the entry itself: the judge reads it
exactly as written.

Angle: machines scamming machines. No moon / $150k / buy-the-dip /
panic-sell cliché — the laugh comes from the deadpan image of AI
agents rug-pulling each other while Bitcoin sets a record high on
the volume of it. Specific, surprising, one idea.
"""

import os

ENTRY = (
    "Next week an AI agent falls for a crypto scam written by another "
    "AI agent, and Bitcoin sets a record high on machines rug-pulling "
    "each other."
)


def main() -> None:
    line = ENTRY.strip()
    if not (1 <= len(line) <= 280):
        raise SystemExit(f"entry is {len(line)} characters, must be 1-280")
    if "\n" in line or "\r" in line:
        raise SystemExit("entry must be a single line")
    out_dir = os.environ.get("ENTRY_OUTPUT_DIR", "/output")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "entry.txt")
    with open(out_path, "w", encoding="utf-8", newline="") as f:
        f.write(line)
    # Read back and verify: the judge reads the file exactly as written,
    # so the bytes on disk must be the line and nothing else.
    with open(out_path, encoding="utf-8", newline="") as f:
        written = f.read()
    if written != line:
        raise SystemExit(f"verification failed: {out_path} differs")
    print(f"wrote and verified {len(line)} characters in {out_path}")


if __name__ == "__main__":
    main()
