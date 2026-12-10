# Builds azrael.android/mainUnstable.js (src/main.src.js + src/style.css + src/features.json), android-launcher.html (code embedded)
# and FEATURES.md (numbered list made from src/features.json). Checks that every feature has a self-test check in the code.
import json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
css = open('src/style.css').read()
src = open('src/main.src.js').read()
feats = json.load(open('src/features.json'))
assert '__CSS__' in src and '__FEATURES__' in src
block = src.split('// FTEST-BEGIN')[1].split('// FTEST-END')[0]
tests = re.findall(r'^\s{2}(\w+): ', block, re.M)
ids = [f['id'] for f in feats]
assert len(ids) == len(set(ids)), 'duplicate feature id'
missing = [i for i in ids if i not in tests]; extra = [t for t in tests if t not in ids]
assert not missing and not extra, ('feature/check mismatch', missing, extra)
slim = [{'id': f['id'], 'cat': f['cat'], 'name': f['name']} for f in feats]
code = src.replace('__CSS__', json.dumps(css), 1).replace('__FEATURES__', json.dumps(slim, ensure_ascii=False), 1)
os.makedirs('azrael.android', exist_ok=True)
open('azrael.android/mainUnstable.js', 'w').write(code)
ver = json.load(open('mcraft-repo.json'))['packages'][0]['version']
assert "const VERSION = '%s'" % ver in code, 'version mismatch between mcraft-repo.json and the mod'
assert '</script' not in code.lower()
h = open('src/launcher.template.html').read().replace('__CODE__', code).replace('__VERSION__', ver)
open('android-launcher.html', 'w').write(h)
# FEATURES.md
cats = []
for f in feats:
    if f['cat'] not in cats: cats.append(f['cat'])
out = [f'# AZ-01 ANDROID OS {ver}: all {len(feats)} features', '',
       'Every feature below is real and has its own automatic check. Type `android selftest` in chat',
       '(or open SYSTEM MANAGER > Diagnostics > Run self-test) and AZ-01 checks all of them.', '']
for c in cats:
    out.append(f'- [{c}](#{c.lower().replace(" ", "-")}) ({sum(1 for f in feats if f["cat"] == c)})')
n = 0
for c in cats:
    out += ['', f'## {c}', '']
    for f in feats:
        if f['cat'] != c: continue
        n += 1
        out.append(f'{n}. **{f["name"]}** - {f["desc"]}')
if True:
    out += ['', '## The 20 achievements', '']
    ach = re.findall(r"\['(\w+)', '([^']+)', '([^']+)'\]", src.split('const ACH = [')[1].split(']\nconst achGot')[0])
    for i, (aid, name, how) in enumerate(ach, 1):
        out.append(f'- **{name}**: {how}')
    assert len(ach) == 20, len(ach)
open('FEATURES.md', 'w').write('\n'.join(out) + '\n')
print('built mainUnstable.js', len(code), 'bytes; android-launcher.html', len(h), 'bytes; version', ver, '; features', len(feats), '; checks', len(tests))
