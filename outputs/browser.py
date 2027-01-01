"""Serve only this game on the local machine. No directory or external access."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copyfileobj
from urllib.parse import urlsplit
import webbrowser,sys

GAME=Path(__file__).resolve().with_name("The Last Inference.html")
PORT=47821
URL=f"http://127.0.0.1:{PORT}/"
class Game(BaseHTTPRequestHandler):
    server_version="LastInference/5.1"
    def do_GET(self):
        if self.headers.get("Host") not in (f"127.0.0.1:{PORT}",f"localhost:{PORT}"):
            return self.send_error(403)
        if urlsplit(self.path).path not in ("/","/index.html"):
            return self.send_error(404)
        with GAME.open("rb") as source:
            self.send_response(200)
            self.send_header("Content-Type","text/html; charset=utf-8")
            self.send_header("Content-Length",str(GAME.stat().st_size))
            self.send_header("Cache-Control","no-store")
            self.send_header("X-Frame-Options","DENY")
            self.send_header("X-Content-Type-Options","nosniff")
            self.end_headers()
            if self.command=="GET":
                try: copyfileobj(source,self.wfile,262144)
                except (BrokenPipeError, ConnectionResetError,ConnectionAbortedError): pass
    do_HEAD=do_GET
    def log_message(self,*args): pass

if __name__=="__main__":
    server=ThreadingHTTPServer(("127.0.0.1",PORT),Game)
    if "--open" in sys.argv:webbrowser.open(URL)
    server.serve_forever()

