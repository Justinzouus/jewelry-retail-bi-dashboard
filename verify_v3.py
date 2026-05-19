# -*- coding: utf-8 -*-
import re
with open(r"C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\一级报表原型20260519-3.html", "r", encoding="utf-8") as f:
    c = f.read()

print("=== Report Jump Sections ===")
print("  report-jump-section divs:", len(re.findall("report-jump-section", c)))
print("  report-jump-title:", len(re.findall("report-jump-title", c)))
print("  report-jump-category:", len(re.findall("report-jump-category", c)))
links = re.findall(r'<a href="https://[^"]+" target="_blank">([^<]+)</a>', c)
print("  hyperlinked report names:", len(links))
for l in links:
    print("    -", l)

print("\n=== KPI Metrics ===")
p1 = r"\u5ba2\u5355\u4ef7\u73af\u6bd4"  # 客单价环比
print("  colorizeSub has kejiāhuanbi:", bool(re.search(p1, c)))
p2 = r"\u975e\u9556\u5d4c\u9500\u552e\u989d" + "|" + r"\u5360\u6bd4"  # 非镶嵌销售额|占比
print("  fei xiang qian title:", bool(re.search(p2, c)))
p3 = r"\u590d\u8d2d\u9500\u552e\u989d" + "|" + r"\u5360\u6bd4"  # 复购销售额|占比
print("  fu gou title:", bool(re.search(p3, c)))
print("  CS sub kejiā:", "kejiā" in c or "\u5ba2\u5355\u4ef7\u73af\u6bd4" in c)
print("  PS sub kejiā:", "\u5ba2\u5355\u4ef7\u73af\u6bd4:-3%" in c)

print("\n=== Script Structure ===")
print("  <script> tags:", len(re.findall("<script>", c)))
print("  </script> tags:", len(re.findall("</script>", c)))
print("  </body></html>:", bool(re.search("</body>", c) and re.search("</html>", c)))

print("\n=== No URL text in links ===")
bad = re.findall(r"<a[^>]*>https?://[^<]+</a>", c)
if bad:
    print("  FAIL -", len(bad), "links showing URL")
else:
    print("  OK - no links display URL as text")
