// An older, cached workshop document can point at a chunk removed by Pages.
// Refresh its manifest once, retaining the active tab and the user's draft.
;(()=>{
 const url=new URL(location.href)
 let retrying=false
 function retry(){
  if(retrying)return
  retrying=true
  if(!url.searchParams.has('rbBoot')){
   url.searchParams.set('rbBoot',Date.now())
   location.replace(url)
   return
  }
  function error(){
   const el=document.getElementById('loading')||document.body.appendChild(document.createElement('p'))
   el.hidden=false
   const a=document.createElement('a')
   url.searchParams.set('rbBoot',Date.now())
   a.href=url;a.textContent='工坊资源加载失败，点击重试';a.style.color='#ffcf76'
   el.replaceChildren(a)
  }
  if(document.body)error()
  else document.addEventListener('DOMContentLoaded',error,{once:true})
 }
 window.addEventListener('error',e=>{
  if(e.target?.tagName==='SCRIPT'&&e.target.type==='module')retry()
 },true)
 window.addEventListener('vite:preloadError',retry)
})()
