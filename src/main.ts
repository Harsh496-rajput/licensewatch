import './style.css';import {parseLock,type Dependency} from './lockfile';const $=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;const file=$<HTMLInputElement>('file'),scan=$<HTMLButtonElement>('scan'),download=$<HTMLButtonElement>('export'),status=$('status'),rows=$('rows');let deps:Dependency[]=[];type Finding=Dependency&{license:string;advisories:string[]|null};let findings:Finding[]=[];const root=document.documentElement;try{root.dataset.theme=localStorage.getItem('license-theme')||'dark'}catch{}$('theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('license-theme',root.dataset.theme)}catch{}};
const review = $<HTMLInputElement>('review');
function filterFindings() {
  let count = 0;
  for (const row of Array.from(rows.children) as HTMLElement[]) {
    row.hidden = review.checked && row.dataset.review !== 'true';
    if (!row.hidden) count++;
  }
  $('visible').textContent = findings.length
    ? 'Showing ' + count + ' of ' + findings.length + ' packages. JSON includes all results.'
    : '';
}
review.onchange = filterFindings;
function resetFilter() {
  review.disabled = true;
  review.checked = false;
  $('visible').textContent = '';
}
file.onchange=async()=>{resetFilter();deps=[];findings=[];rows.replaceChildren();$('summary').textContent='';scan.disabled=download.disabled=true;const f=file.files?.[0];if(!f)return;file.disabled=true;try{if(f.size>5000000)throw Error('Maximum 5 MB');deps=parseLock(JSON.parse(await f.text()));if(!deps.length)throw Error('No supported registry dependencies');if(deps.length>300)throw Error('Limit 300 unique dependencies per audit');status.textContent=deps.length+' unique package versions ready';scan.disabled=false}catch(e){status.textContent=String(e)}finally{file.disabled=false;file.value=''}};
async function json(url:string,options:RequestInit={}){const r=await fetch(url,{...options,signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('HTTP '+r.status);return r.json()}
async function advisoriesFor(d:Dependency):Promise<string[]>{const ids=new Set<string>();let token:string|undefined;for(let page=0;page<20;page++){const result=await json('https://api.osv.dev/v1/query',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({package:{name:d.name,ecosystem:'npm'},version:d.version,...(token?{page_token:token}:{})})});
    // An empty object is a valid no-match response. Malformed results must stay unknown.
    if (!result || typeof result !== 'object' || Array.isArray(result) || 'error' in result)
      throw Error('Invalid advisory response');
    const entries = result.vulns === undefined ? [] : result.vulns;
    if (!Array.isArray(entries)) throw Error('Invalid advisory list');
    for (const entry of entries) {
      if (typeof entry?.id !== 'string' || !entry.id.trim()) throw Error('Missing advisory ID');
      ids.add(entry.id.trim());
    }
    token = result.next_page_token;
    if (token !== undefined && typeof token !== 'string') throw Error('Invalid next page token');
    if (!token) return [...ids];
  }throw Error('OSV pagination limit exceeded')}
scan.onclick=async()=>{resetFilter();scan.disabled=file.disabled=download.disabled=true;findings=[];rows.replaceChildren();$('summary').textContent='';try{for(let i=0;i<deps.length;i+=5){const batch=deps.slice(i,i+5);const results=await Promise.all(batch.map(async d=>{const [license,advisories]=await Promise.all([json('https://registry.npmjs.org/'+encodeURIComponent(d.name)+'/'+encodeURIComponent(d.version)).then(x=>typeof x.license==='string'?x.license:'Not declared').catch(()=> 'Lookup unavailable'),advisoriesFor(d).catch(()=>null)]);return {...d,license,advisories} as Finding}));for(const f of results){findings.push(f);const tr=document.createElement('tr');
  tr.dataset.review = String(f.advisories === null || f.advisories.length > 0 || f.license === 'Lookup unavailable');
  for(const value of [f.name,f.version,f.license,f.advisories===null?'Lookup unavailable':f.advisories.join(', ')||'None returned']){const td=document.createElement('td');td.textContent=value;tr.append(td)}rows.append(tr)}status.textContent='Audited '+findings.length+' / '+deps.length} $('summary').textContent=findings.filter(f=>f.advisories?.length).length+' package versions with advisories · '+findings.filter(f=>f.advisories===null).length+' vulnerability lookups unavailable · '+findings.filter(f=>f.license==='Lookup unavailable').length+' license lookups unavailable';download.disabled=false;review.disabled=false;filterFindings()}catch(e){status.textContent=String(e)}finally{scan.disabled=file.disabled=false}};
download.onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(findings,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='dependency-audit.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};