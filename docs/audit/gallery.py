"""Build an offline audit page from two isolated dist directories (R, D)."""
from pathlib import Path
import sys,json
def assets(path):
    return [next(Path(path).rglob('*.'+ext)).read_text() for ext in ('css','js')]
r,d=map(assets,sys.argv[1:3])
out=Path('test-results')
out.mkdir(exist_ok=True)
(out/'gallery.html').write_text('''<!doctype html><meta charset=utf-8><title>UI-01 · Synthetic</title>
<style>body{font:14px system-ui}iframe{border:0;display:block}#log{white-space:pre-wrap}</style>
<h1>UI-01 · Синтетика · без сети</h1><div id=log></div>
<script>const builds='''+json.dumps([r,d],ensure_ascii=False).replace('<',r'\u003c')+r'''
const scenarios=['login','ADMIN','ANALYST','ANALYST/jobs','ANALYST/detail','AUDITOR','AUDITOR/jobs','AUDITOR/detail','CONTROLLER','CONTROLLER/terms','CONTROLLER/detail','CONTROLLER/receipt','registry','calendar','lessons','draft','similar','card']
function run(scene){
 const [role,view]=scene.split('/')
 const card={id:'D-01',choice:'Продлить сопровождение',reviewOn:'2026-08-01',owner:'Команда А',version:1,approved:false,overdue:true,period:'2026-07',reason:'Стабильный SLA',quote:'Продлить на месяц',source:'DEMO',alternatives:[],assumptions:[],metrics:[{code:'SLA',unit:'%'}]}
 const item={id:'F-01',contractId:'C-01',rowVersion:1,period:'2026-11',revisionId:'R-01',status:view==='receipt'?'CONFIRMED':'CANDIDATE',potential:'15000.00',evidenceIds:['E-01']}
 const dashboard={potential:'15000.00',confirmed:'10000.00',recovered:'9000.00',blockedCount:0}
 const responses={dashboard,overview:{dashboard,findings:{items:[item],truncated:false},blocks:[]},'findings/F-01':item,'findings/F-01/breakdown':{revisionId:'R-01',expected:'25000.00',invoiced:'10000.00',sources:['invoices.csv · 2']},decisions:[card],calendar:[card],'decisions/D-01':card,'decisions/D-01/audit':[]}
 Object.defineProperty(window,'localStorage',{value:{getItem:()=>null,setItem:()=>{}}})
 window.fetch=async url=>{
   const data=responses[url.split('?')[0].slice(8)]
   return Response.json(data??{message:'Synthetic'},{status:data?200:404})
 }
 const get=sel=>document.querySelector(sel)
 async function wait(sel){
   for(let i=0;i<200;i++){
     if(get(sel))return get(sel)
     await new Promise(resolve=>setTimeout(resolve,50))
   }
   throw Error(sel)
 }
 window.check=async()=>{
   if(scene==='login')await wait('.welcome')
   else if(role===role.toUpperCase()){
     ;(await wait('[name=token]')).value=role+'-synthetic'
     get('form').requestSubmit()
     await wait('nav')
     if(role!=='ADMIN')await wait('button.row')
     if(['terms','jobs'].includes(view))get('nav button:last-child').click()
     if(['detail','receipt'].includes(view))get('button.row').click()
     await wait(view==='terms'?'textarea':view==='jobs'||role==='ADMIN'?'.narrow':view?'.detail':'.metrics')
   }else{
     await wait('tr.link')
     if(scene==='card'){get('tr.link').click();await wait('.card')}
     else if(scene!=='registry'){
       document.querySelectorAll('.bar button')[['','registry','calendar','lessons','draft','similar'].indexOf(scene)].click()
       await wait({calendar:'tr.overdue',draft:'textarea',lessons:'section:nth-of-type(2) input',similar:'select'}[scene])
     }
   }
   await document.fonts.ready
   requestAnimationFrame(()=>requestAnimationFrame(()=>parent.report(scene,innerWidth,document.documentElement.scrollWidth,get('h2')?.textContent)))
 }
}
const log=document.querySelector('#log'), records=[]
window.report=(s,w,x,h)=>{
 records.push([s,w,x,h])
 if(records.length===54)log.textContent='Готово '+records.length+' · ширина документа 360 / 768 / 1440 · '+scenarios.map(s=>s+' '+records.filter(a=>a[0]===s).sort((a,b)=>a[1]-b[1]).map(a=>a[2]).join('/')).join(' · ')
}
for(const [i,s] of scenarios.entries()){
 const [css,js]=builds[Number(i>=12)]
 for(const w of [360,768,1440]){
   const f=document.createElement('iframe')
   f.width=w;f.height=900;f.id=s+'-'+w;f.title=f.id
   f.srcdoc='<!doctype html><html lang=ru><meta http-equiv="Content-Security-Policy" content="connect-src &apos;none&apos;"><style>'+css+'</style><div id=root></div><script>('+run+')('+JSON.stringify(s)+')<\/script><script type=module>'+js+'\n;window.check()<\/script>'
   const a=document.createElement('a');a.textContent=f.id+' ';a.href='#'+f.id;log.after(a)
   document.body.append(f.id,f)
 }
}
</script>''')
