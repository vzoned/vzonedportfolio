#!/usr/bin/env python3
"""
Optional Python local server for VZONED Portfolio:
Serves static files AND persists Instagram-style Reel likes to data/reel-likes.json.
Usage: python3 app.py (defaults to http://localhost:3001)
"""
import json
import os
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("PORT", "3001"))
ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(ROOT, "data")
LIKES_FILE = os.path.join(DATA_DIR, "reel-likes.json")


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
        path_only = self.path.split("?")[0]
        if path_only == "/api/reels/likes":
            body = json.dumps(read_likes()).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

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
