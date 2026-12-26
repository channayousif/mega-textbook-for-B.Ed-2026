"""Runs INSIDE a private Kaggle CPU kernel: render one lecture with Remotion (Feature 041, T007).

Pushed by scripts/media/kaggle-encode.mjs runOnKaggle(..., kernel='render_lecture.py') for
scripts/media/lecture/edit.mjs. job.json's arguments are: -i <bundle> -sha256 <hex> <output>. The
bundle is an uncompressed tar of video-studio's package files, remotion/src, public/ (fonts, logo and the
cut recording), props.json and render_animations.py, whose Node and Chrome set-up is reused here.
Writes the silent video and result.json. The caller deletes the kernel and its dataset afterwards.
"""
import glob, hashlib, json, os, subprocess, sys, tarfile, time

WORK = "/tmp/lecture"
OUT = "/kaggle/working"


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    job_file = glob.glob("/kaggle/input/**/job.json", recursive=True)[0]
    job = json.load(open(job_file))
    a = job["args"]
    bundle = os.path.join(os.path.dirname(job_file), a[a.index("-i") + 1].replace("@in/", ""))
    if sha256(bundle) != a[a.index("-sha256") + 1]:
        return {"code": 2, "stderr": "bundle hash does not match"}
    os.makedirs(WORK, exist_ok=True)
    with tarfile.open(bundle, "r:") as tf:
        for m in tf.getmembers():
            if not (m.isfile() or m.isdir()) or m.name.startswith("/") or ".." in m.name.split("/"):
                return {"code": 2, "stderr": "unsafe tar member: " + m.name}
        tf.extractall(WORK)
    sys.path.insert(0, WORK)
    import render_animations as setup
    print("node", setup.ensure_node(), flush=True)
    setup.ensure_chrome_libs()
    env = dict(os.environ, CI="1", DO_NOT_TRACK="1")
    t0 = time.time()
    out = os.path.join(OUT, job["out"])
    log = ""
    for cmd in (["npm", "ci", "--no-audit", "--no-fund"],
                ["npx", "remotion", "render", "remotion/src/index.ts", "Lecture", out, "--props=props.json", "--public-dir=public",
                 "--muted", "--crf=18", "--concurrency=100%", "--log=info"]):
        print("$ " + " ".join(cmd), flush=True)
        p = subprocess.run(cmd, cwd=WORK, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        log = p.stdout[-4000:]
        print(log, flush=True)
        if p.returncode:
            return {"code": p.returncode, "stderr": log}
    return {"code": 0, "stderr": "", "seconds": round(time.time() - t0, 1), "sha256": sha256(out), "bytes": os.path.getsize(out)}


if __name__ == "__main__":
    try:
        res = main()
    except (Exception, SystemExit) as e:
        res = {"code": 1, "stderr": repr(e)}
    json.dump(res, open(os.path.join(OUT, "result.json"), "w"))
    print(json.dumps(res)[:500])
