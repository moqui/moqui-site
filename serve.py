#!/usr/bin/env python3
"""Preview missing pages and Java wiki bookmarks using the site's 404.html."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os

ROOT = os.path.dirname(os.path.abspath(__file__))


class PreviewServer(ThreadingHTTPServer):
    # The homepage requests many small local logos at once.
    request_queue_size = 64


class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isfile(path) or os.path.isfile(os.path.join(path, "index.html")):
            return super().send_head()

        rel = os.path.relpath(path, self.directory).replace(os.sep, "/")
        wiki = any(rel == prefix or rel.startswith(prefix + "/") for prefix in (
            "java/docs", "docs/framework", "docs/mantle", "docs/apps", "docs/moqui", "m/docs", "m/alldocs"
        ))
        ext = os.path.splitext(rel)[1].lower()
        if ext in ("", ".html") or (wiki and ext not in (".md", ".json", ".js")):
            # Mirror the planned wiki rewrite while exercising the Pages fallback.
            page = open(os.path.join(self.directory, "404.html"), "rb")
            self.send_response(200 if wiki else 404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(os.fstat(page.fileno()).st_size))
            self.end_headers()
            return page
        return super().send_head()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8080"))
    print("Serving %s at http://127.0.0.1:%s/" % (ROOT, port))
    PreviewServer(("127.0.0.1", port), Handler).serve_forever()
