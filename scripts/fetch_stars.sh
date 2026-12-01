#!/usr/bin/env bash
# Refresh data/stars.json with stargazer counts for every GitHub repo in data/resources.json.
# Needs an authenticated `gh` CLI. Uses the search API in batches to stay within rate limits.
set -euo pipefail
cd "$(dirname "$0")/.."
mapfile -t repos < <(python3 -c '
import json,re
d=json.load(open("data/resources.json"))
def items(c):
    for s in c.get("sections",[]): yield from s["items"]
    yield from c.get("items",[])
for c in d["categories"]:
    for i in items(c):
        m=re.match(r"https://github.com/([^/]+/[^/#?]+)/?$", i["url"])
        if m: print(m.group(1))
' | sort -u)
tmp=$(mktemp)
for ((i=0;i<${#repos[@]};i+=15)); do
  q=""; for r in "${repos[@]:i:15}"; do q="$q repo:$r"; done
  gh api -X GET search/repositories -f q="$q" -f per_page=100 \
    --jq '.items[] | {key: (.full_name|ascii_downcase), value: {stars: .stargazers_count, archived: .archived, pushed: .pushed_at[:10]}}' >> "$tmp"
  sleep 2.5
done
python3 - "$tmp" <<'PY'
import json,sys
rows=[json.loads(l) for l in open(sys.argv[1]) if l.strip()]
out={r["key"]:r["value"] for r in rows}
json.dump(dict(sorted(out.items())),open("data/stars.json","w"),indent=1)
print(f"{len(out)} repos")
PY
rm -f "$tmp"
