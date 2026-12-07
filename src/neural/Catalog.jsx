import React, {useEffect, useMemo, useState, useDeferredValue} from 'react';
import {asset} from '../config';
import {DocumentReader} from './DocumentReader';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
function localMarkdown(body){return body.replace(/(!?)\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(_,image,path,label)=>image ? `![${label||''}](${asset('data/'+path.split('/').map(encodeURIComponent).join('/'))})` : `[${label||path.split('/').pop()}](#local:${encodeURIComponent(path)})`);}
export function Catalog({skills=false}){
 const [data,setData]=useState(null),[error,setError]=useState(''),[q,setQ]=useState(''),[vault,setVault]=useState(''),[type,setType]=useState('notes'),[page,setPage]=useState(0),[selected,setSelected]=useState(null);
 const query=useDeferredValue(q.trim().toLowerCase());
 useEffect(()=>{const controller=new AbortController();fetch(asset(skills?'data/skills.json':'data/catalog.json'),{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('资料索引尚未生成');return r.json();}).then(d=>{setData(d);const id=new URLSearchParams(location.search).get('doc');if(id&&!skills)setSelected(d.records.find(r=>r.id===id)||null);}).catch(e=>{if(e.name!=='AbortError')setError(e.message);});return()=>controller.abort();},[skills]);
 const rows=useMemo(()=>data?.records.filter(r=>(!vault||r.vault===vault)&&(type!=='notes'||r.isNote)&&(type!=='files'||!r.isNote)&&(!query||(r.title+'\n'+r.path+'\n'+(r.body||'')).toLowerCase().includes(query)))||[],[data,vault,type,query]);
 useEffect(()=>setPage(0),[query,vault,type]);
 const pages=Math.max(1,Math.ceil(rows.length/40)),current=Math.min(page,pages-1);
 return <div className="page page-catalog">
  <header className="page-head"><div><p className="eyebrow">THE ARCHIVE <span>{skills?'Skill 工具箱':'知识库'}</span></p><h1>{skills?'按用途，找到你的工具。':'让灵感，有处安放。'}</h1><p className="page-sub">{data?`${data.records.length.toLocaleString()} 份资料 · ${data.counts.reduce((s,x)=>s+x.notes,0).toLocaleString()} 篇文档 · ${data.counts.length} 个分类`:'正在打开本地资料…'}<em>Local collection</em></p></div></header>
  <p className="catalog-notice">{skills?'框架演示 · 尚未导入 Skill':'框架演示 · 这里只包含公开占位内容'}<em>Local files</em></p>
  {skills&&<div className="skill-categories" role="group" aria-label="Skill 分类菜单"><button className={!vault?'active':''} onClick={()=>setVault('')}>全部工具</button>{data?.counts.map(c=><button key={c.name} className={vault===c.name?'active':''} onClick={()=>setVault(c.name)}>{c.name}<small>{c.notes}</small></button>)}</div>}
  <div className="toolbar-row catalog-toolbar">
   <input aria-label="搜索全部资料" placeholder="搜索标题、路径或正文…" value={q} onChange={e=>setQ(e.target.value)}/>
   <select aria-label="选择分类" value={vault} onChange={e=>setVault(e.target.value)}><option value="">全部分类</option>{data?.counts.map(v=><option key={v.name} value={v.name}>{v.name} · {v.notes} 篇</option>)}</select>
   <select aria-label="资料类型" value={type} onChange={e=>setType(e.target.value)}><option value="notes">文档正文</option><option value="files">附件与其他文件</option><option value="all">全部文件</option></select>
  </div>
  {error&&<p role="alert">{error}</p>}
  <div className={`catalog-layout ${selected?'has-reader':''}`}>
   <section className="catalog-results glass"><header><span>找到 {rows.length.toLocaleString()} 项<em>Results</em></span><span>{current+1} / {pages}</span></header>
    {rows.slice(current*40,(current+1)*40).map(r=><button key={r.id} className={`catalog-row ${selected?.id===r.id?'active':''}`} onClick={()=>setSelected(r)}><span className="catalog-kind">{r.isNote?'文':r.ext.replace('.','').slice(0,4)||'文件'}</span><span><b>{r.title}</b><small>{skills?(r.description||r.vault):r.vault+" / "+r.path}</small></span><span aria-hidden="true">↗</span></button>)}
    {!rows.length&&data&&<p className="empty">没有找到匹配资料<em>No matches</em></p>}
    <footer><button className="pill" disabled={!current} onClick={()=>setPage(current-1)}>上一页<em>Previous</em></button><button className="pill" disabled={current>=pages-1} onClick={()=>setPage(current+1)}>下一页<em>Next</em></button></footer>
   </section>
   {selected&&<aside className="catalog-document"><DocumentReader key={selected.id} record={selected} records={data.records} onNavigate={id=>setSelected(data.records.find(r=>r.id===id))} onClose={()=>setSelected(null)}/></aside>}
  </div>
 </div>;
}
