#!/usr/bin/env python3
with open('i18n.js', 'r') as f:
    c = f.read()

fr_section = c.split('fr:')[1] if 'fr:' in c else ''
keys_fr = [
    'project5.screenshot.cover.alt',
    'project5.screenshot.cover.caption',
    'project6.screenshot.cover.alt',
    'project6.screenshot.cover.caption',
    'project7.screenshot.cover.alt',
    'project7.screenshot.cover.caption',
]
for k in keys_fr:
    present = k in fr_section
    print(f'{k}: FR={present}')