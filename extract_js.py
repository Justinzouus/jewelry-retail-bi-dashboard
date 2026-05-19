import re, os, sys

html_path = r'C:\Users\dr005108\Desktop\工作资料\26年5月\人店货客BI体系框架\一级报表原型20250519-1.html'
js_path = r'C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\extracted.js'

with open(html_path, encoding='utf-8') as f:
    html = f.read()

# Extract content between <script> and </script>
match = re.search(r'<script>(.*?)</script>', html, re.DOTALL)
if match:
    js_content = match.group(1)
    with open(js_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
    print(f'JS extracted: {len(js_content)} chars, {js_content.count(chr(10))} lines')
else:
    print('ERROR: no <script> tag found')
    sys.exit(1)
