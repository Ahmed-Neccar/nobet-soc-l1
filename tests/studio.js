async function testStudio(){
 let checks=0
 function ok(v,m){checks++;if(!v)throw Error(m+' '+checks)}
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 function click(t){const x=all('main button,nav button').find(b=>b.textContent.trim()===t);if(!x)throw Error('button '+t);x.click()}
 function input(x,v){x.value=v;x.dispatchEvent(new Event('input'));x.dispatchEvent(new Event('change'))}
 window.confirm=()=>true
 if(location.hash==='#check'){
 ok(!locked&&data.days[6].notes[1]==='Türkçe QA'&&studio.results.length===5&&studio.talks.length===interviewBank.length&&studio.light&&studio.favs.length===1&&studio.name==='Kontrol'&&studio.portfolio[1][0]==='Örnek','reload')
 ok(plus.projects[1].draft==='eski proje'&&studio.labs.every(l=>l.closed)&&studio.practice.text==='Devam'&&studio.exam.answers[0]===3,'in progress')
 ok(valid(data),'restore')
 document.body.innerText='DONE '+localStorage.getItem('checks')+' + '+checks+' reload'
 return
 }
 ok(!locked&&data.days[6].notes[1]==='Türkçe QA'&&plus.projects[1].draft==='eski proje'&&plus.cards[10]===2&&data.weeks[3].notes[0]==='eski hafta'&&data.dates.includes('2025-04-01')&&JSON.parse(localStorage.getItem(key+'.v3copy')).days[6].done,'upgrade')
 click('SOC laboratuvarı')
 click('Filtreleri temizle');ok(all('tbody tr').length===40,'clear')
 for(let os of ['Linux','Windows']){input(q('main select'),os);ok(all('tbody tr').length===events3.filter(e=>e.os===os).length,'OS')}
 click('Filtreleri temizle');input(q('main input[type=date]'),events3[0].day);ok(all('tbody tr').length===5,'date')
 for(let i=0;i<8;i++){
 openLab(i)
 ok(all('tbody tr').length===5,'5 records')
 input(q('main input[type=text]'),cases3[i][3])
 ok(all('tbody tr').length===3,'ip')
 input(all('main input[type=text]')[1],cases3[i][2]);ok(all('tbody tr').length===3,'user')
 input(all('main input[type=text]')[2],events3[i*3].id);ok(all('tbody tr').length>=1,'event')
 input(all('main input[type=text]')[2],'none');ok(!q('tbody tr'),'no match')
 openLab(i);click('Değerlendir ve kapat');ok(!studio.labs[i].closed,'reject blank')
 for(let j=0;j<3;j++){q('input[aria-label="Kanıt '+(i*3+j+1)+'"]').click();q('input[name=ans'+j+'][value="'+cases3[i][7+j]+'"]').click()}
 input(q('main textarea'),'İnceleme '+i);click('Değerlendir ve kapat');ok(studio.labs[i].closed&&labScore(i)===100,'lab closed')
 click('Yeniden aç');ok(!studio.labs[i].closed,'reopen lab');click('Değerlendir ve kapat')
 }
 click('Koç ve hazırlık');ok(metrics()[2][1]===100&&all('main progress').length===7,'coach')
 for(let i=0;i<600;i++){
 let a=examQ(i,121);ok(a.options.length===4&&new Set(a.options.map(o=>o[1])).size===4&&a.options.some(o=>o[0]===a.j)&&a.prompt.length>6,'q'+i)
 }
 for(let [scope,n] of [['all',25],['all',50],['all',100],['w11',50],['m1',100]]){
 go('exams');input($('examGroup'),scope);input($('examSize'),n);input($('examTime'),15);click('Denemeyi başlat')
 let e=studio.exam;ok(e.ids.length===n&&new Set(e.ids).size===n&&e.end>0,'size')
 ok(e.ids.every(id=>scope==='all'||(scope==='w11'?id>=550:id>=200&&id<400)),'scope')
 q('input[name=ans0][value="'+e.ids[0]%5+'"]').click();click('İleri →');click('← Geri');ok(q('input[name=ans0]:checked'),'persist')
 e.ids.forEach((id,j)=>e.answers[j]=id%5)
 if(n===25){e.end=Date.now()-10;studioTick()}else click('Sınavı bitir')
 ok(!studio.exam&&examScore(studio.results.at(-1))===100,'finish')
 }
 for(let i=0;i<15;i++){go('exams');input($('examGroup'),i<12?'w'+i:'m'+(i-12));input($('examSize'),25);startExam();ok(studio.exam.ids.every(id=>i<12?Math.floor(id/50)===i:Math.floor(id/200)===i-12),'month and week');studio.exam=null}
go('library');input($('search3'),'4625');ok(q('#matches3 .box'),'search');q('#matches3 button').click();click('★ Favoriler');ok(all('#matches3 .box').length===1,'star')
 click('⌕ Genel arama');ok(!starsOnly&&all('#matches3 .box').length>300,'all')
 input($('search3'),'eski hafta');q('#matches3 .box .flex button').click();ok(page==='review'&&wi===3,'weekly')
 click('⌕ Genel arama');input($('search3'),'Türkçe QA');q('#matches3 .box .flex button').click();ok(page==='task'&&di===6,'daily')
 document.documentElement.requestFullscreen=undefined;click('Tam ekran');ok(document.body.classList.contains('wide3'),'wide');click('Tam ekran');ok(!document.body.classList.contains('wide3'),'narrow')
 for(const i of interviewBank.keys()){
 go('talk');input($('talkQ'),i);click('Prova başlat');input(q('main textarea'),'Örnek cevap')
 if(i===0){studio.practice.end=Date.now()-1;studioTick()}else click('Yanıtı tamamla')
 for(let j=0;j<4;j++)all('main input[type=checkbox]')[j].click();click('Puanı kaydet');ok(!studio.practice&&metrics()[5][1]===100,'talk')
 }
 go('portfolio');data.days[50].notes=['Test notu','Test öğrendim','','Kanıt'];click('Günlükten not ekle');click('Günlükten not ekle');ok(studio.portfolio[0][0]==='Test notu'&&studio.portfolio[0][1]==='Kanıt','import once');let dl=[];HTMLAnchorElement.prototype.click=function(){dl.push(this.download)}
 window.print=()=>ok($('paper').textContent.length>5,'print')
 for(let i=0;i<8;i++){input(q('select[aria-label="Proje seç"]'),i);input(q('main textarea'),'Örnek')
 for(let t of ['report','en','md','cv']){input($('docType'),t);ok($('preview3').textContent===buildDoc(i,t),'preview');click('Dosyayı indir');click('Yazdır / PDF kaydet')}}
 ok(dl.length===32,'32 downloads')
 go('settings3');input(q('main input[type=text]'),'Kontrol');input(q('main select'),90);click('Açık temaya geç');ok(document.body.classList.contains('light')&&studio.goal===90,'setting')
 go('talk');click('Prova başlat');input(q('main textarea'),'Devam')
 go('exams');click('Denemeyi başlat');studio.exam.answers[0]=3;save()
 let d=JSON.parse(localStorage.getItem(key));ok(valid(d),'valid snapshot');d.studio.exam.ids[0]=666;ok(!valid(d),'bad schema')
 let raw=JSON.stringify(data);await restore({files:[new Blob([raw])]});ok(JSON.stringify(data)===raw,'round trip');localStorage.setItem('checks',checks);location.hash='check';location.reload()
}
testStudio().catch(e=>document.body.innerText='FAIL '+e.stack.slice(0,120))
