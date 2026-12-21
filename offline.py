from pathlib import Path
import http.server, threading, subprocess, os, tempfile, shutil
root=Path(__file__).resolve().parent/'PWA'
result=[]
done=threading.Event()
class Handler(http.server.BaseHTTPRequestHandler):
 def do_GET(self):
  name=self.path.strip('/')
  if name=='check':
   b=b"""<script>
(async()=>{
 await navigator.serviceWorker.register('./sw.js')
 await navigator.serviceWorker.ready
 if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.oncontrollerchange=resolve)
 let keys=await caches.keys(), cache=await caches.open(keys[0])
 if((await cache.keys()).length!==4)throw Error('cache')
 await fetch('stop')
 for(let u of ['./','index.html']){
 let r=await fetch(u)
 if(!r.ok||!(await r.text()).includes('function finalPage5'))throw Error('fallback')
 }
 await fetch('pass')
})().catch(()=>fetch('fail'))
</script>"""
  elif name in ['pass','fail','stop']:
   result.append(name)
   if name!='stop':done.set()
   b=b'ok'
  elif name in ['sw.js','index.html','manifest.webmanifest','icon-192.png','icon-512.png'] and not result:
   b=(root/name).read_bytes()
  else:return self.send_error(503)
  self.send_response(200)
  self.send_header('Content-Type','text/javascript' if name=='sw.js' else 'text/html')
  self.send_header('Cache-Control','no-store')
  self.end_headers()
  self.wfile.write(b)
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 chrome=os.getenv('CHROME') or shutil.which('google-chrome') or shutil.which('chromium') or r'C:\Program Files\Google\Chrome\Application\chrome.exe'
 proc=subprocess.Popen([chrome,'--headless','--disable-gpu','--no-first-run','--user-data-dir='+tmp,'http://127.0.0.1:%s/check'%server.server_port],stderr=subprocess.DEVNULL)
 try:
  assert done.wait(20) and result==['stop','pass'],result
  print('OFFLINE PASS')
 finally:
  proc.terminate()
  proc.wait()
  server.shutdown()
