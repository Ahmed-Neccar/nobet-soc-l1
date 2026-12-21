async function verify5(){
 let n=0
 function ok(v,t){if(!v)throw Error(t+' '+n);n++}
 if(location.hash==='#again'){
 ok(valid(data)&&data.final5.at===3&&data.final5.note==='örnek','reload')
 document.body.innerText='FIVE PASS '+localStorage.getItem('n5')+' + '+n
 return
 }
 for(let light of [false,true]){
 document.body.classList.toggle('light',light)
 for(let p of ['hub','final5','backup']){
 go(p);ok(document.documentElement.scrollWidth<=innerWidth,p+' overflow')
 }
 }
 check5();ok($('health5').textContent.includes('geçerli'),'storage')
 go('task',18);ok(resume5()===18,'resume')
 go('hub');ok(week5(0).includes('Bekliyor'),'weekly')
 studio.results.push({label:'test',ids:make(25,i=>i),answers:make(25,i=>i?i%5:-1),seed:1,end:0,pos:0,date:today()})
 custom5();ok(studio.exam.ids[0]===0&&new Set(studio.exam.ids).size===25&&valid(data),'adaptive')
 studio.exam=null
 data.final5={...fresh5(),start:Date.now(),note:'ara',proof:[1]}
 let partial=JSON.stringify(data)
 window.confirm=()=>true
 data.final5=fresh5()
 await restore({files:[new Blob([partial])]})
 ok(data.final5.note==='ara'&&data.final5.proof[0]===1,'partial restore')
 go('hub')
 document.querySelector('button[onclick*="beginTalk"]').click()
 ok(studio.practice.i===interviewBank.length-1,'interview')
 studio.practice=null
 for(let level of [0,1,2]){
 data.final5=fresh5();go('final5')
 document.querySelectorAll('main section button')[level].click()
 ok(data.final5.level===level&&$('logs5'),'start')
 search5('PC-7');ok($('logs5').children.length===4,'pivot')
 search5('');decide5(1);ok(!data.final5.at,'empty')
 data.final5.note='örnek'
 for(let a of alerts5){a[1].forEach(i=>proof5(i,true));decide5(a[2])}
 ok(mean(data.final5.answers)===100&&valid(data),'score')
 }
 let raw=JSON.stringify(data),x=JSON.parse(raw)
 x.final5.proof=[12];ok(!valid(x),'bad proof')
 let preview=''
 window.confirm=t=>{preview=t;return false}
 await restore({files:[new Blob([raw])]})
 ok(preview.includes('Şu an')&&JSON.stringify(data)===raw,'preview')
 localStorage.setItem('n5',n);location.hash='again';location.reload()
}
verify5().catch(e=>document.body.innerText='FAIL '+e.stack.slice(0,230))
