import json

jsonl_path = r'C:\Users\dr005108\.workbuddy\projects\c-Users-dr005108-WorkBuddy-2026-05-13-task-2\95d0106f-38d4-4fee-a507-efa3477f3e94.jsonl'

with open(jsonl_path, encoding='utf-8') as f:
    lines = f.readlines()

# Extract user messages with actual user queries (not system-reminder wrapping)
results = []
for i, line in enumerate(lines):
    line = line.strip()
    if not line:
        continue
    try:
        obj = json.loads(line)
    except:
        continue
    
    if obj.get('role') == 'user' and obj.get('type') == 'message':
        content = obj.get('content', [])
        text = ''
        if isinstance(content, list):
            for item in content:
                if isinstance(item, dict) and item.get('type') == 'input_text':
                    text = item.get('text', '')
        elif isinstance(content, str):
            text = content
        
        # Extract the user_query part
        if '<user_query>' in text:
            start = text.find('<user_query>') + len('<user_query>')
            end = text.find('</user_query>')
            if end > start:
                query = text[start:end].strip()
                results.append((i, query))
        elif text and '<system-reminder' not in text[:100]:
            results.append((i, text[:2000]))

print(f'Found {len(results)} user queries')
for idx, (line_num, query) in enumerate(results):
    print(f'\n=== Query {idx+1} (line {line_num}) ===')
    print(query[:3000])
