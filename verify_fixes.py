#!/usr/bin/env python3
# Vérification finale complète
import os

def check(text, substr):
    return substr in text

print('=== VÉRIFICATION FINALE ===')
print()

# 1. Pages projet
for f in ['projets/hydroxyapatite.html', 'projets/kompas-mug.html', 'projets/python-meteo.html']:
    with open(f, 'r') as fp:
        c = fp.read()
    print(f + ':')
    print('  main.js:', check(c, 'main.js'))
    print('  ../lightbox.js:', check(c, '../lightbox.js'))
    print('  .js class:', check(c, 'document.documentElement.classList.add'))
    print('  aria-label fixed:', check(c, 'aria-label="Change language"'))
    print()

# 2. index.html
with open('index.html', 'r') as f:
    c = f.read()
print('index.html:')
print('  i18n.js:', check(c, 'i18n.js'))
print('  main.js:', check(c, 'main.js'))
print('  .js class:', check(c, 'document.documentElement.classList.add'))
print('  aria-label fixed:', check(c, 'aria-label="Change language"'))
print()

# 3. CSS checks
with open('css/main.css', 'r') as f:
    c = f.read()
print('css/main.css:')
print('  html.js [data-reveal]:', check(c, 'html.js [data-reveal]'))
print('  html:not(.js) fallback:', check(c, 'html:not(.js) [data-reveal]'))
print('  prefers-reduced-motion:', check(c, 'prefers-reduced-motion: reduce'))
print('  font-width removed:', not check(c, 'font-width'))
print()

# 4. main.js checks
with open('main.js', 'r') as f:
    c = f.read()
print('main.js:')
rm_check = "rootMargin: '0px 0px 50px 0px'"
print('  rootMargin 50px:', check(c, rm_check))
print('  threshold 0:', check(c, 'threshold: 0'))
print('  fallback 1500ms:', check(c, '1500'))
print('  single revealObserver:', c.count('window.revealObserver = new IntersectionObserver') == 1)
print('  languagechange re-observe:', check(c, 'languagechange:i18n'))
print()

# 5. i18n.js checks
with open('i18n.js', 'r') as f:
    c = f.read()
print('i18n.js:')
print('  UL/OL protection:', check(c, 'tagName ==='))
print('  missing keys fallback:', check(c, 'Fallback: garder'))
print('  cover keys EN:', check(c, 'project5.screenshot.cover.alt') and check(c, 'project6.screenshot.cover.alt') and check(c, 'project7.screenshot.cover.alt'))
print()

# 6. lightbox.js at root
print('lightbox.js at root:', os.path.exists('lightbox.js'))