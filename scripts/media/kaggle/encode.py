# Runs INSIDE a private Kaggle CPU kernel (D-2026-0110), pushed by scripts/media/kaggle-encode.mjs.
# Reads job.json from the job's private dataset, runs ffmpeg with its arguments ("@in/<name>" is a
# dataset file, "@out/<name>" a file in /kaggle/working), and writes result.json with the exit
# code, the stderr tail, the ffmpeg seconds and the output's SHA-256.
import glob
import hashlib
import json
import os
import subprocess
import time

jobs = glob.glob('/kaggle/input/**/job.json', recursive=True)
if not jobs:
    raise SystemExit('encode.py: no job.json under /kaggle/input')
base = os.path.dirname(jobs[0])
job = json.load(open(jobs[0]))
work = '/kaggle/working'


def resolve(a):
    if a.startswith('@in/'):
        return os.path.join(base, a[4:])
    if a.startswith('@out/'):
        return os.path.join(work, a[5:])
    return a


args = [resolve(a) for a in job['args']]
t0 = time.time()
p = subprocess.run(['ffmpeg', *args], capture_output=True, text=True)
out = os.path.join(work, job['out'])
res = {'code': p.returncode, 'stderr': p.stderr[-4000:], 'seconds': round(time.time() - t0, 1)}
if p.returncode == 0 and os.path.exists(out):
    h = hashlib.sha256()
    with open(out, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    res['sha256'] = h.hexdigest()
    res['bytes'] = os.path.getsize(out)
json.dump(res, open(os.path.join(work, 'result.json'), 'w'))
print(json.dumps({k: v for k, v in res.items() if k != 'stderr'}))
