async function test6(){
 const ok=(v,m)=>{if(!v)throw Error(m)},all=s=>[...document.querySelectorAll('.soc6 '+s)]
 if(location.hash==='#resume'){
 go('room6')
 ok(valid(data)&&data.soc6.round===2&&data.soc6.items[0].note==='ara'&&all('input:checked').length===1,'reload')
 document.body.innerText='SOC PASS';return
 }
 ok(valid(data)&&!data.soc6,'legacy')
 let original=JSON.stringify(data.days)
 go('room6')
 let x=data.soc6
 let old={...x};delete old.edition
 ok(valid6(old)&&incidents6(old).every(c=>bank6.some(b=>b[0]===c.title)),'v6')
 let types=new Set()
 for(let i=0;i<100;i++)incidents6({...x,seed:i*7919}).forEach(c=>types.add(c.title))
 ok(types.size===18,'coverage')
 for(let light of [false,true]){
 document.body.classList.toggle('light',light)
 for(let t=1;t<=4;t++){
 all('.nav7 button')[t].click()
 ok(page===routes7[t]&&all('.entry7').length>=(t===1?24:4),'route '+t)
 ok(document.documentElement.scrollWidth<=innerWidth,'overflow '+t)
 focus7(1);ok(x.slot===0&&all('.entry7').length>0,'filter')
 $('search7').value='none';list7();ok(!all('.entry7').length,'empty')
 $('search7').value='';list7()
 if(t===1){$('source7').selectedIndex=2;list7();ok(all('.entry7').length===incidents6(x).flatMap(c=>c.rows).filter(r=>r.src==='Cihaz').length,'source')}
 all('summary')[0].click()
 all('input[type=checkbox]')[0].click()
 let text=all('textarea')[0];text.value='ortak';text.dispatchEvent(new Event('input'))
 all('.nav7 button')[0].click()
 ok(all('input:checked').length===1&&all('textarea')[0].value==='ortak','shared')
 all('input:checked')[0].click()
 }
 }
 for(let seed=0;seed<100;seed++){
 let cs=incidents6({...x,seed})
 ok(new Set(cs.map(c=>c.title)).size===4&&cs.every(c=>c.rows.length===6&&c.rows.filter(r=>r.yes).length===2),'generator')
 }
 for(let light of [true,false]){
 document.body.classList.toggle('light',light);render()
 ok(document.documentElement.scrollWidth<=innerWidth,'overflow')
 }
 go('mail7');all('summary')[0].click();all('.entry7[open] button')[1].click()
 ok(page==='intel7'&&all('.entry7').length>0&&$('search7').value.endsWith('.test'),'domain')
 all('summary')[0].click();all('.entry7[open] button')[0].click()
 ok(page==='logs7'&&all('.entry7').length===6,'linked logs')
 go('room6')
 finish6();ok(!x.total,'blank')
 for(let i=0;i<4;i++){
 all('.queue6 button')[i].click()
 let c=incidents6(x)[i],a=x.items[i]
 ok(all('.log6').length===24,'list')
 for(let t=1;t<=4;t++){all('#tabs6 button')[t].click();ok(all('.log6').length>=4,'tab')}
 filter6(0,c.ip);ok(all('.log6').length===6,'pivot')
 c.rows.forEach((r,k)=>{if(r.yes)all('input[type=checkbox]')[k].click()})
 filter6(0,'none');ok(!all('.log6').length,'empty')
 filter6(0,'');ok(all('input:checked').length===2,'proof')
 all('select').forEach(el=>{el.value=i?c.risk:1-c.risk;el.dispatchEvent(new Event('change'))})
 let note=all('textarea')[0];note.value='<örnek>';note.dispatchEvent(new Event('input'))
 finish6();finish6();ok(a.done&&score6(a,c)===(i?100:40)&&x.total===i+1,'grade')
 }
 next6();ok(data.soc6.archive.length===1&&data.soc6.points===340&&!document.querySelector('örnek'),'history')
 all('input[type=checkbox]')[0].click();data.soc6.items[0].note='ara';save()
 let raw=JSON.stringify(data),bad=JSON.parse(raw);bad.soc6.items[0].proof=[25]
 ok(!valid(bad)&&JSON.stringify(data.days)===original,'validation')
 window.confirm=()=>true
 await restore({files:[new Blob([raw])]})
 ok(JSON.stringify(data)===raw,'restore')
 location.hash='resume';location.reload()
}
test6().catch(e=>document.body.innerText='FAIL '+e.stack.slice(0,210))
