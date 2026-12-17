"""Run: python3 server.py [port]. Open http://127.0.0.1:8765 by default."""
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
from service import PageService

ROOT = Path(__file__).parent
service = PageService()


class Handler(BaseHTTPRequestHandler):
    def send_json(self, status, body):
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/api/page":
            return self.send_json(200, {"page": service.get_page()})
        files = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript")}
        if self.path not in files:
            return self.send_json(404, {"error": "Not found"})
        name, mime = files[self.path]
        data = (ROOT / name).read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
            if self.path == "/api/page":
                result = {"page": service.save_page(body["page"])}
            elif self.path == "/api/generate":
                result = {"page": service.generate(body["instruction"])}
            else:
                return self.send_json(404, {"error": "Not found"})
            self.send_json(200, result)
        except (ValueError, KeyError, TypeError) as error:
            self.send_json(400, {"error": str(error)})


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"Open http://127.0.0.1:{port}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
