import React,{useEffect,useState,useMemo} from 'react';
import {asset} from '../config';
import {DocumentReader} from './DocumentReader';
export function Resources(){
 const [data,setData]=useState(null),[records,setRecords]=useState([]),[category,setCategory]=useState(''),[query,setQuery]=useState(''),[selected,setSelected]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let alive=true;Promise.all(['work-resources','catalog'].map(n=>fetch(asset('data/'+n+'.json')).then(r=>{if(!r.ok)throw Error('本地目录未就绪');return r.json();}))).then(([d,c])=>{if(alive){setData(d);setRecords(c.records);}}).catch(e=>setError(e.message));return()=>{alive=false};},[]);
 const rows=useMemo(()=>data?.resources.filter(r=>(!category||r.category===category)&&(!query||(r.title+' '+r.source).toLowerCase().includes(query.toLowerCase())))||[],[data,category,query]);
 function open(id){setSelected(records.find(r=>r.id===id)||null);}
 return <div className="page page-catalog"><header className="page-head"><div><p className="eyebrow">WORK RESOURCES</p><h1>按工作，找到资料。</h1><p className="page-sub">本地文档直接预览和编辑 · 工具网址保留原入口</p></div></header>
 <div className="skill-categories" role="group" aria-label="工作资源分类"><button className={!category?'active':''} onClick={()=>setCategory('')}>全部资源</button>{data?.categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}<small>{data.resources.filter(r=>r.category===c).length}</small></button>)}</div>
 <div className="toolbar-row catalog-toolbar"><input aria-label="搜索工作资源" placeholder="搜索资料或工具…" value={query} onChange={e=>setQuery(e.target.value)}/><button className="pill" onClick={()=>open(data?.missingId)}>待补链接与文件</button></div>{error&&<p role="alert">{error}</p>}
 <div className={`catalog-layout ${selected?'has-reader':''}`}><section className="catalog-results glass"><header>找到 {rows.length} 项</header>{rows.map((r,i)=>r.recordId?<button className="catalog-row" key={i} onClick={()=>open(r.recordId)}><span className="catalog-kind">文</span><span><b>{r.title}</b><small>{r.category} · {r.status}</small></span><span>打开</span></button>:<a className="catalog-row resource-link" key={i} href={r.url} target="_blank" rel="noreferrer"><span className="catalog-kind">链</span><span><b>{r.title}</b><small>{r.category} · {r.status}</small></span><span>打开网址</span></a>)}</section>{selected&&<aside className="catalog-document"><DocumentReader key={selected.id} record={selected} records={records} onNavigate={open} onClose={()=>setSelected(null)}/></aside>}</div></div>;
}
