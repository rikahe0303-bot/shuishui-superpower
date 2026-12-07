import React,{useEffect,useState,useMemo} from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {asset} from '../config';
export function requestDocument(action,payload){
 return new Promise((resolve,reject)=>{
  if(window.parent===window)return reject(Error('请在 Obsidian 看板中编辑本地文件'));
  const id=globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);let timer,retry;
  const receive=e=>{if(e.source!==window.parent||e.data?.channel!=='shuishui-document-response'||e.data.id!==id)return;clearTimeout(timer);clearInterval(retry);window.removeEventListener('message',receive);e.data.ok?resolve(e.data.result):reject(Error(e.data.error));};
  window.addEventListener('message',receive);timer=setTimeout(()=>{clearInterval(retry);window.removeEventListener('message',receive);reject(Error('本地编辑连接暂未响应，可点击重新连接；正文仍可阅读'));},12000);
  const send=()=>window.parent.postMessage({channel:'shuishui-document-request',id,action,...payload},'*');
  if(action==='read')retry=setInterval(send,1500);
  send();
 });
}
export const recordFile=r=>{try{return new URL(r.uri).searchParams.get('file');}catch{return null;}};
function rendered(body){return body.replace(/!\[\[[^\]]*\]\]/g,'').replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(_,p,label)=>`[${label||p.split('/').pop()}](#local:${encodeURIComponent(p)})`);}
export function DocumentReader({recordId,record,records,onNavigate,onClose}){
 const [all,setAll]=useState(records||[]),[item,setItem]=useState(record||null),[file,setFile]=useState(null),[body,setBody]=useState(''),[draft,setDraft]=useState(''),[revision,setRevision]=useState(null),[related,setRelated]=useState([]),[editing,setEditing]=useState(false),[loading,setLoading]=useState(true),[message,setMessage]=useState(''),[saving,setSaving]=useState(false),[native,setNative]=useState(false),[connectionAttempt,setConnectionAttempt]=useState(0);
 useEffect(()=>{let alive=true;setLoading(true);
  (async()=>{let list=records;if(!list){const res=await fetch(asset('data/catalog.json'));const data=await res.json();list=data.records;}if(!alive)return;setAll(list);const found=record||list.find(r=>r.id===recordId);setItem(found||null);setFile(found?recordFile(found):null);if(found){setBody(found.body||'');setDraft(found.body||'');}if(!found){setLoading(false);setMessage('没有找到对应的本地文件');}
  })().catch(e=>{if(alive){setMessage(e.message);setLoading(false);}});return()=>{alive=false;};
 },[recordId,record,records]);
 useEffect(()=>{if(!file||!item)return;let alive=true;setLoading(true);setEditing(false);setMessage('');setNative(false);
  requestDocument('read',{file}).then(r=>{if(!alive)return;setBody(r.body);setDraft(r.body);setRevision(r.revision);setRelated(r.related||[]);setNative(true);}).catch(e=>{if(!alive)return;setBody(item.body||'');setDraft(item.body||'');setRelated([]);setMessage(window.parent===window?'公开框架演示 · 仅占位文稿':e.message);}).finally(()=>{if(alive)setLoading(false);});return()=>{alive=false;};
 },[file,item,connectionAttempt]);
 const confirmLeave=()=>!editing||draft===body||window.confirm('有未保存的修改，离开并放弃这些修改吗？');
 const openFile=path=>{if(confirmLeave())setFile(path);};
 const navigate=(id)=>{if(confirmLeave()){const next=all.find(r=>r.id===id);if(onNavigate)onNavigate(id);else if(next){setItem(next);setFile(recordFile(next));}}};
 function follow(href){
  if(href?.startsWith('#local:')){const name=decodeURIComponent(href.slice(7)).replace(/\.md$/,'');const found=all.find(r=>r.path.replace(/\.md$/,'')===name||recordFile(r)?.replace(/\.md$/,'')===name);
   if(found){navigate(found.id);return;}
   const known=related.find(r=>r.file.replace(/\.md$/,'')===name||r.file.endsWith('/'+name+'.md')||r.file===name);if(known){openFile(known.file);return;}
   if(name.startsWith('水母看板/')){openFile(name.endsWith('.md')?name:name+'.md');return;}
   setMessage('这个链接的文件未被导入，不能在本地打开');return;
  }
  if(href?.startsWith('obsidian://')){const target=new URL(href).searchParams.get('file');if(target)openFile(target);return;}
  if(href&&!/^[a-z]+:/i.test(href)&&!href.startsWith('#')){
   const base=item?.installedPath&&file===recordFile(item)?file.replace(/\.md$/,''):file.slice(0,file.lastIndexOf('/'));
   const pieces=(base+'/'+decodeURIComponent(href.split('#')[0])).split('/');const path=[];for(const p of pieces){if(p==='..')path.pop();else if(p!=='.')path.push(p);}openFile(path.join('/'));return;
  }
  if(href?.startsWith('https://')||href?.startsWith('http://'))window.open(href,'_blank','noopener');
 }
 async function save(){setSaving(true);setMessage('');try{const r=await requestDocument('save',{file,body:draft,revision});setBody(r.body);setRevision(r.revision);setEditing(false);setMessage('已保存到 Obsidian 本地文件');}catch(e){setMessage(e.message);}finally{setSaving(false);}}
 const title=file&&item&&file!==recordFile(item)?file.split('/').pop():item?.title||'本地文件';
 const markdown=useMemo(()=>rendered(body),[body]);const code=file&&!file.endsWith('.md');
 return <section className="document-reader glass" aria-label="文件预览与编辑">
  <div className="document-toolbar"><header><div><p className="eyebrow">{editing?'编辑本地文件':'文件预览'}</p><h2>{title}</h2></div>{onClose&&<button className="icon-btn" aria-label="关闭文件预览" onClick={()=>{if(confirmLeave())onClose();}}>×</button>}</header>
  <div className="document-actions">
   {!editing?<button className="pill primary" disabled={loading} onClick={()=>{if(native){setEditing(true);setDraft(body);setMessage('');}else{setConnectionAttempt(x=>x+1);setMessage('正在重新连接本地文件…');}}}>编辑文件</button>:<><button className="pill primary" disabled={saving} onClick={save}>{saving?'保存中…':'保存修改'}</button><button className="pill" disabled={saving} onClick={()=>{if(draft===body||window.confirm('放弃这次修改吗？')){setEditing(false);setDraft(body);}}}>取消编辑</button></>}
   {file&&<button className="pill" onClick={()=>requestDocument('open',{file}).catch(e=>setMessage(e.message))}>在笔记页打开</button>}
   {item&&file!==recordFile(item)&&<button className="pill" onClick={()=>openFile(recordFile(item))}>返回说明</button>}
  </div></div>
  {message&&<p className="document-message" role="status">{message}{!native&&window.parent!==window&&<button className="pill" onClick={()=>setConnectionAttempt(x=>x+1)}>重新连接</button>}</p>}
  {loading&&<p className="quiet">正在连接本地文件…</p>}{editing?<textarea className="document-editor" aria-label="编辑本地正文" value={draft} onChange={e=>setDraft(e.target.value)}/>:<div className="document-body catalog-markdown">{code?<pre>{body}</pre>:!body.trim()?<p className="quiet">这份文件暂时没有文字正文</p>:<ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{img:()=>null,a:({href,children})=><a href={href||'#'} onClick={e=>{e.preventDefault();follow(href);}}>{children}</a>}}>{markdown}</ReactMarkdown>}</div>}
  {!!related.length&&<details className="document-related"><summary>配套文件 · {related.length} 个</summary>{related.map(r=><button key={r.file} onClick={()=>openFile(r.file)}>{r.file.split('/').slice(-2).join('/')}</button>)}</details>}
 </section>;
}
