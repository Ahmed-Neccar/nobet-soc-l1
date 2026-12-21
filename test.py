from pathlib import Path
import os,sys,shutil,subprocess,tempfile
root=Path(__file__).resolve().parent
html=(root/'SOC-L1.html').read_text(encoding='utf-8-sig')
pwa=root/'PWA/index.html'
tags='<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#102934"><link rel="apple-touch-icon" href="icon-192.png">'
target=html.replace('<title>',tags+'<title>',1)
if '--sync' in sys.argv:
    pwa.write_bytes(target.encode())
assert pwa.read_text(encoding='utf-8-sig')==target,'PWA farklı. Gözden geçir ve gerekirse --sync kullan.'
chrome=os.getenv('CHROME') or shutil.which('google-chrome') or shutil.which('chromium') or r'C:\Program Files\Google\Chrome\Application\chrome.exe'
for suite,seed,expected in [
    ('soc','','SOC PASS'),
    ('five','','FIVE PASS 26 + 1'),
    ('desk',"""if(location.hash!=='#reload'){let test=empty();test.plus=plusDefault();test.studio=newStudio();test.days[16].notes[0]='Kayıt 🧪';test.days[16].done=true;test.plus.cards[0]=2;test.studio.favs=['s5'];test.studio.name='Eski';localStorage.setItem(key,JSON.stringify(test))}""",'DESK PASS 936 + 3'),
    ('studio',"""if(location.hash!=='#check'){let test=empty();test.plus=plusDefault();test.days[6].notes[1]='Türkçe QA';test.days[6].done=true;test.plus.projects[1].draft='eski proje';test.plus.cards[10]=2;test.weeks[3].notes[0]='eski hafta';test.dates=['2025-04-01'];localStorage.setItem(key,JSON.stringify(test))}""",'DONE 803 + 3 reload')]:
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        d=Path(tmp)
        marker='try{let raw=localStorage.getItem(key)'
        assert marker in html and '</script></html>' in html
        js=(root/'tests'/(suite+'.js')).read_text(encoding='utf-8-sig')
        page=html.replace(marker,seed+marker,1).replace('</script></html>',js+'</script></html>')
        f=d/'test.html'
        f.write_bytes(page.encode())
        proc=subprocess.run([chrome,'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+str(d/'profile'),'--window-size=320,850' if suite in ('five','soc') else '--window-size=510,850','--virtual-time-budget=3000','--dump-dom',f.as_uri()],capture_output=True,timeout=60,check=True)
        result=proc.stdout.decode('utf8','replace')[-320:]
        if expected not in result:sys.exit(suite+' FAILED '+result)
        print(suite,expected)



