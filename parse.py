import json

with open(r'C:\Users\vknow\.gemini\antigravity-ide\brain\5a3e6ff8-d475-4681-99e5-cfc88d724f17\.system_generated\steps\300\content.md', 'r', encoding='utf-8') as f:
    text = f.read()
    json_str = text.split('---')[1].strip()
    data = json.loads(json_str)
    
    good_projects = []
    
    for r in data:
        desc = r.get('description', '')
        if desc is None:
            desc = ""
        name = r.get('name', '')
        
        # Filter out AI2 extensions
        if "AI2" in desc or "App Inventor" in desc or "Extension" in desc or "extension" in desc or "AI2" in name or "Extension" in name:
            continue
            
        # Keep non-empty ones or specific ones
        good_projects.append(r)
        
    for r in good_projects[:25]:
        print(f"{r['name']}: {r.get('description', '')}")
