#!/usr/bin/env python3
"""
Optional Python local server for VZONED Portfolio:
Serves static files AND persists Instagram-style Reel likes to data/reel-likes.json.
Usage: python3 app.py (defaults to http://localhost:3001)
"""
import json
import os
import re
import urllib.request
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

PORT = int(os.environ.get("PORT", "3001"))
ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(ROOT, "data")
LIKES_FILE = os.path.join(DATA_DIR, "reel-likes.json")
DRIVE_ID_RE = re.compile(r"^[a-zA-Z0-9_-]{15,60}$")


def read_likes():
    try:
        if os.path.isfile(LIKES_FILE):
            with open(LIKES_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
    except Exception:
        pass
    return {}


def write_likes(data):
    os.makedirs(DATA_DIR, exist_ok=True)
    with open(LIKES_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


class VzonedHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path_only = parsed.path
        if path_only == "/api/reels/likes":
            body = json.dumps(read_likes()).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if path_only == "/api/reel-video":
            qs = parse_qs(parsed.query)
            file_id = (qs.get("id") or [""])[0].strip()
            if not DRIVE_ID_RE.match(file_id):
                self.send_response(400)
                self.end_headers()
                return
            target_url = f"https://drive.google.com/uc?export=download&id={file_id}"
            req_headers = {"User-Agent": "Mozilla/5.0"}
            if "Range" in self.headers:
                req_headers["Range"] = self.headers["Range"]
            req = urllib.request.Request(target_url, headers=req_headers)
            try:
                with urllib.request.urlopen(req, timeout=20) as upstream:
                    ctype = upstream.headers.get("Content-Type", "video/mp4")
                    if "text/html" in ctype:
                        # Retry with confirm=t for larger Drive files
                        req2 = urllib.request.Request(
                            f"https://drive.usercontent.google.com/download?id={file_id}&export=download&confirm=t",
                            headers=req_headers,
                        )
                        with urllib.request.urlopen(req2, timeout=20) as u2:
                            self._pipe_video(u2)
                            return
                    self._pipe_video(upstream)
            except Exception:
                self.send_response(502)
                self.end_headers()
            return
        super().do_GET()

    def _pipe_video(self, upstream):
        status = getattr(upstream, "status", 200)
        self.send_response(status)
        self.send_header("Content-Type", upstream.headers.get("Content-Type", "video/mp4"))
        self.send_header("Accept-Ranges", upstream.headers.get("Accept-Ranges", "bytes"))
        for hdr in ("Content-Length", "Content-Range"):
            val = upstream.headers.get(hdr)
            if val:
                self.send_header(hdr, val)
        self.end_headers()
        while True:
            chunk = upstream.read(65536)
            if not chunk:
                break
            try:
                self.wfile.write(chunk)
            except BrokenPipeError:
                break

    def do_POST(self):
        path_only = self.path.split("?")[0]
        if path_only == "/api/reels/like":
            length = min(int(self.headers.get("Content-Length", "0")), 100_000)
            raw = self.rfile.read(length)
            try:
                payload = json.loads(raw.decode("utf-8") or "{}")
                reel_id = str(payload.get("id", "")).strip()
                if not reel_id:
                    raise ValueError("Missing reel id")
                likes = read_likes()
                likes[reel_id] = {
                    "count": int(payload.get("count", 0)),
                    "liked": bool(payload.get("liked", False)),
                    "cat": str(payload.get("cat", "all")),
                    "updatedAt": datetime.now(timezone.utc).isoformat(),
                }
                write_likes(likes)
                resp = json.dumps({"ok": True, "id": reel_id, "data": likes[reel_id]}).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
            except Exception as exc:
                err = json.dumps({"error": str(exc)}).encode("utf-8")
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(err)))
                self.end_headers()
                self.wfile.write(err)
            return
        self.send_response(404)
        self.end_headers()


if __name__ == "__main__":
    print(f"VZONED Python server running at http://localhost:{PORT}")
    ThreadingHTTPServer(("0.0.0.0", PORT), VzonedHandler).serve_forever()
