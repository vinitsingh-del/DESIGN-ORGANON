const $=s=>document.querySelector(s), groups=[...new Set(data.map(x=>x.g))], builds=new Map(data.map(x=>[x.i,x.name]))
let group='',device='desktop',limit=16,current,filtered
const brand=$('#brand'),page=$('#page'),query=$('#query'),dialog=$('dialog'),variant=$('#variant')
for(const [i,name] of [...builds].sort((a,b)=>a[1].localeCompare(b[1])))brand.add(new Option(name,i))
$('#count').textContent=groups.length+' component families · '+data.length+' examples from '+builds.size+' storefront builds'
const cache=new Map(),css=new Map()
function extract(x){
 if(cache.has(x))return cache.get(x)
 const doc=document.implementation.createHTMLDocument('')
 const box=doc.createElement('div')
 box.className=x.par
 box.id='organon-part'
 box.innerHTML=x.s
 doc.body.append(box)
 const absolute=s=>{try{return new URL(s,x.url).href}catch{return s}}
 box.querySelectorAll('[src],[href],[poster]').forEach(el=>{
 for(const a of ['src','href','poster']){
 const v=el.getAttribute(a)
 if(v&&!v.startsWith('#'))el.setAttribute(a,absolute(v))
 }})
 if(!css.has(x.i)){
 const sheet=new CSSStyleSheet()
 sheet.replaceSync(sheets[x.i].replace(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi,(m,url)=>/^(#|data:)/.test(url)?m:'url("'+absolute(url)+'")'))
 css.set(x.i,sheet)
 }
 function select(rules){
 return [...rules].map(r=>{
 if(r.selectorText){
 const s=r.selectorText.replace(/::?[\w-]+(?:\([^)]*\))?/g,m=>m===':root'?m:'').replace(/(^|,)\s*(?=,|$)/g,'$1 *')
 try{if(!doc.querySelector(s)&&!doc.querySelector(r.selectorText))return ''}catch{}
 }else if(r.cssRules&&!r.name){
 const inside=select(r.cssRules)
 return inside?r.cssText.split('{')[0]+'{\n'+inside+'\n}':''
 }
 return r.cssText
 }).filter(Boolean).join('\n')
 }
 const action=/^(Add to Cart|Buy Now)$/.test(x.g)
 const styles=select(css.get(x.i).cssRules)+'\n#organon-part {position:relative!important; inset:auto!important; display:'+(action?'flex;align-items:center;justify-content:center':'block')+'!important; width:100%!important; height:auto!important; margin:0!important; padding:0!important; border:none!important; transform:none!important; opacity:1!important; visibility:visible!important; background:transparent!important; box-shadow:none!important}\n#organon-part > :first-child {position:relative!important; inset:auto!important; transform:none!important; opacity:1!important; visibility:visible!important;'+(action?'min-height:46px;flex:1;':'')+'}'
 const output='<style>\n'+styles+'\n</style>\n'+box.outerHTML
 cache.set(x,output)
 return output
}
const papers={18:'#0b1325',13:'#07164a',12:'#112469',10:'#003275',11:'#051853',14:'#071757',29:'#e1ece3',52:'#fff1cd',35:'#f8e2cb',33:'#fce1e8',39:'#f5ebe9',15:'#003b92',49:'#173b3e',42:'#e0e4e7',45:'#16161c'}
function preview(host,x){
 const stage=document.createElement('div'),f=document.createElement('iframe')
 stage.className='stage'
 stage.style.setProperty('--paper',papers[x.i]||'#f7f4ee')
 host.append(stage)
 f.tabIndex=-1
 f.title=x.name+' '+x.g
 f.sandbox='allow-same-origin'
 const width=device==='mobile'?390:1120
 const compact=/Cart$|Buy Now|Prices|Quantity|Ratings|Variants|Delivery|Wishlist|Product cards|Product badges|Buy boxes|Hero actions/.test(x.g)
 f.width=width
 f.height=240
 f.onload=()=>{
 const part=f.contentDocument?.getElementById('organon-part')
 if(!part)return
 const fit=()=>{
 const h=Math.min(4200,Math.max(36,part.scrollHeight,part.offsetHeight)+56)
 if(+f.height!==h)f.height=h
 const scale=Math.min(1,(stage.clientWidth-28)/(part.offsetWidth+16),(stage.clientHeight-20)/h)
 f.style.transform='translate(-50%,-50%) scale('+scale+')'
 f.style.cssText+=';left:50%;top:50%;opacity:1'
 }
 fit()
 const obs=new ResizeObserver(fit)
 obs.observe(part);obs.observe(stage)
 stage.cleanup=()=>obs.disconnect()
 }
 f.srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src https: data:; style-src \'unsafe-inline\'; font-src https: data:">'+extract(x)+'<style>html,body{background:transparent!important;display:block!important;margin:0!important;padding:0!important;max-width:none!important;min-height:0!important;overflow:hidden!important;height:auto!important;width:100%!important}body:before,body:after,#organon-part:before,#organon-part:after{display:none!important}body #organon-part{max-width:'+(compact?350:width-24)+'px!important;margin:28px auto!important}#organon-part *{animation:none!important;transition:none!important}#organon-part>.reveal,#organon-part>.rv,#organon-part>.hidden{display:block!important}</style>'
 stage.append(f)
}
function clean(host){host.querySelectorAll('.stage').forEach(s=>s.cleanup?.());host.replaceChildren()}
function snippet(x){
 const content=extract(x).replace(/(^|[}\n])\s*([^{}]+)\{/g,(match,prefix,selector)=>prefix+selector.replace(/:root|\bhtml\b|\bbody\b/g,':host')+'{')
 return '<div><template shadowrootmode="open">\n'+content.replace('</style>',':host{display:block;max-width:none;height:auto;min-height:0;margin:0;padding:0}\n</style>')+'\n</template></div>'
}
function openExample(x){
 current=x
 $('#title').textContent=x.g+' · '+x.name
 $('#source').href=x.url
 $('#copy').textContent='Copy HTML + CSS'
 $('pre').textContent=snippet(x)
 variant.replaceChildren()
 data.forEach((v,i)=>{if(v.g===x.g)variant.add(new Option(v.name+' · '+v.k,i,false,v===x))})
 clean($('#detail'))
 if(!dialog.open)dialog.showModal()
 preview($('#detail'),x)
 dialog.scrollTop=0
}
variant.onchange=()=>openExample(data[variant.value])
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>clean($('#detail'))
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(snippet(current));$('#copy').textContent='Copied!'}
 catch{const r=document.createRange();r.selectNodeContents($('pre'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Selected · copy manually'}
}
function render(){
 const terms=query.value.toLowerCase().trim().split(/\s+/)
 const matches=data.filter(x=>(!brand.value||x.i==brand.value)&&(!page.value||x.page===page.value)&&terms.every(t=>(x.g+' '+x.name+' '+x.page+' '+x.k+' '+x.s.replace(/<[^>]+>/g,' ')).toLowerCase().includes(t)))
 filtered=matches.filter(x=>!group||x.g===group)
 const nav=$('nav')
 nav.replaceChildren()
 for(const g of ['',...groups]){
 const b=document.createElement('button')
 b.innerHTML=(g||'All components')+'<small>'+matches.filter(x=>!g||x.g===g).length+'</small>'
 b.classList.toggle('on',g===group)
 b.onclick=()=>{group=g;limit=16;render();$('.layout').scrollIntoView({block:'start'})}
 nav.append(b)
 }
 $('.results h2').innerHTML=(group||'All components')+'<small>'+filtered.length+'</small>'
 clean($('#grid'))
 if(!filtered.length)$('#grid').textContent='No matches. Reset filters or choose another component.'
 append(0)
}
function append(start){
 for(const x of filtered.slice(start,limit)){
 const card=document.createElement('article')
 $('#grid').append(card)
 preview(card,x)
 const row=document.createElement('div')
 row.className='row'
 row.innerHTML='<div><small></small><strong></strong></div><button>View code</button>'
 row.querySelector('small').textContent=x.g+' · '+x.page
 row.querySelector('strong').textContent=x.name
 card.append(row)
 card.onclick=()=>openExample(x)
 }
 $('#more').hidden=limit>=filtered.length
}
$('#more').onclick=()=>{limit+=16;append(limit-16)}
query.oninput=brand.onchange=page.onchange=()=>{limit=16;render()}
$('#reset').onclick=()=>{query.value=page.value=brand.value=group='';limit=16;render()}
document.querySelectorAll('[data-width]').forEach(b=>b.onclick=()=>{
 device=b.dataset.width
 document.querySelectorAll('[data-width]').forEach(el=>el.classList.toggle('on',el.dataset.width===device))
 render()
 if(dialog.open)openExample(current)
})
$('.layout').style.scrollMarginTop='118px'
render()
