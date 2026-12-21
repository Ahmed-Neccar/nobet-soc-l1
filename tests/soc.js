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
 for(let seed=0;seed<100;seed++){
 let cs=incidents6({...x,seed})
 ok(new Set(cs.map(c=>c.title)).size===4&&cs.every(c=>c.rows.length===6&&c.rows.filter(r=>r.yes).length===2),'generator')
 }
 for(let light of [true,false]){
 document.body.classList.toggle('light',light);render()
 ok(document.documentElement.scrollWidth<=innerWidth,'overflow')
 }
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
