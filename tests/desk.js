async function run4(){
 let n=0,err='',q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 function ok(v,t){if(!v||err)throw Error((err||t)+' on '+page+' day '+(di+1)+' slot '+slot4+' #'+n);n++}
 window.onerror=(m,u,l)=>{err=m+' line '+l}
 window.confirm=()=>true
 function click(t){let b=all('main button').find(x=>x.textContent.trim()===t);if(!b)throw Error('button '+t+' '+di);b.click()}
 function type(x,v){x.value=v;x.dispatchEvent(new Event('input'));x.dispatchEvent(new Event('change'))}
 function solve(wrong=false){
 let a=item4(),s=scene4(),i=idx4()
 for(let r of s.rows)if(wrong?!r.yes:r.yes)q('[aria-label="Kayıt '+(r.n+1)+' kanıt"]').click()
 q('[name=choice4][value="'+(wrong?(expected4(i)+1)%3:expected4(i))+'"]').click()
 type($('note4'),'Kanıt <test> '+i+' ayrıntılı inceleme ve sonraki adım için kontrol.')
 if(inShift4()){type($('cls4'),queue4[slot4][3]);type($('route4'),queue4[slot4][4])}
 $('send4').click()
 ok(a.done&&a.last===(wrong?0:100)&&q('.verdict4')&&!q('test'),'score')
 }
 if(location.hash==='#reload'){
 ok(data.days[16].done&&data.days[16].notes[0]==='Kayıt 🧪'&&studio.favs[0]==='s5'&&plus.cards[0]===2,'reload old')
 ok(desk.days.every(x=>x.done&&x.last===100)&&desk.history.length===1&&desk.shift.items[1].note==='devam','reload desk')
 ok(valid(data)&&!locked,'valid reload');document.body.innerText='DESK PASS '+localStorage.getItem('n4')+' + '+n;return
 }
 ok(!locked&&JSON.parse(localStorage.getItem(key+'.v4copy')).studio.name==='Eski'&&valid(data),'seed')
 let saved=JSON.stringify(data.days)
 for(let i=0;i<60;i++){
 go('task',i)
 let s=scene4(),a=item4()
 ok(a.mode===0&&$('station4').textContent.includes(s.q)&&s.rows.length===4&&s.rows.filter(x=>x.yes).length===2&&new Set([s.good,s.b,s.c]).size===3,'scene')
 for(let j=0;j<4;j++){q('[aria-label="Kayıt '+(j+1)+' ayrıntısı"]').click();ok($('raw4').textContent.includes(s.rows[j].cols[2]),'details')}
 type(q('#station4 input[type=search]'),'xxzzz');ok(!q('[data-ev]'),'empty')
 type(q('#station4 input[type=search]'),s.rows[1].time);ok(all('[data-ev]').length===1,'match')
 q('#station4 .filter4 button').click();ok(all('[data-ev]').length===4,'reset')
 if(examples4[i]){
 type($('editor4'),'bad');click('▶ Run · Çalıştır');ok($('err4').textContent,'invalid query')
 click('Örnek sorgu');click('▶ Run · Çalıştır');ok(!err&&!$('err4').textContent&&all('[data-ev]').length===(i===43?4:2),'query')
 if(i===43)ok($('list4').textContent.includes('PC-7 × 2'),'group')
 }
 click('Rehberli uygulama');ok($('guide4').textContent.includes('ipucu'),'guidance')
 $('send4').click();ok(!a.done,'blank')
 solve(true);click('Yeniden dene');ok(a.note.includes('Kanıt')&&a.last===0,'retry')
 click('Analist modu');ok(!$('guide4')&&a.mode===2,'analyst')
 solve();ok(valid(data),'valid')
 }
 ok(saved===JSON.stringify(data.days),'days unchanged')
 go('watch');click('Vardiyaya başla');ok(visible4()===2,'start')
 desk.shift.elapsed=44;clock4();ok(visible4()===3&&all('#queue4 tbody tr').length===3,'auto')
 for(let j=0;j<3;j++)click('Sıradakini şimdi getir')
 ok(visible4()===6&&$('arrival4').hidden,'manual')
 for(let j of [2,1,4,5,3,0]){
 all('#queue4 tbody button')[j].click();ok(item4()===desk.shift.items[j]&&item4().priority===100,'priority')
 solve();click('Kuyruğa dön')
 }
 ok(stats4().every(r=>r[1]===100)&&pending4().length===0,'metrics')
 click('Vardiyayı bitir ve arşivle');ok(!desk.shift.end,'no handover')
 type(q('main textarea'),'Tüm kayıtlar aktarıldı.');click('Vardiyayı bitir ve arşivle');ok(desk.history[0].includes('INC-406')&&valid(data),'history')
 let file='';window.print=()=>ok($('paper').textContent.includes('INC-404'),'print');HTMLAnchorElement.prototype.click=function(){file=this.download}
 click('Rapor indir');ok(file==='Vardiya.txt','download');click('Yazdır / PDF');click('Yeni vardiya');click('Vardiyaya başla');open4(1);type($('note4'),'devam')
 go('backup');let raw=JSON.stringify(data),bad=JSON.parse(raw);bad.desk.days[2].proof=[17];ok(!valid(bad),'invalid')
 await restore({files:[new Blob([JSON.stringify(bad)])]});ok(JSON.stringify(data)===raw,'bad restore')
 await restore({files:[new Blob([raw])]});ok(!locked&&JSON.stringify(data)===raw,'restore')
 localStorage.setItem('n4',n);location.hash='reload';location.reload()
}
run4().catch(e=>document.body.innerText='FAIL '+e.stack.slice(0,155))

