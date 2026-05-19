# -*- coding: utf-8 -*-
import re

with open(r"C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\一级报表原型20260519-3.html", "r", encoding="utf-8") as f:
    c = f.read()

# Extract main script block (between <script> and </script>, skip CDN)
# Find the last <script> which is the main one
idx = c.rfind("<script>")
if idx == -1:
    print("ERROR: no <script> found")
    exit(1)
end = c.rfind("</script>")
js = c[idx + len("<script>"):end].strip()

with open(r"C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\check_v3.js", "w", encoding="utf-8") as f:
    f.write(js)

print(f"Extracted JS: {len(js)} chars")
