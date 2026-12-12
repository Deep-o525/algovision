import {useState,useEffect} from 'react';
import {DATA} from './data';
export const delay=s=>Math.round(1000/Math.pow(s,1.4));
export const parseList=(t,min=1,max=30)=>{
  const p=t.split(/[\s,]+/).filter(Boolean),a=p.map(Number);
  if(!p.length||a.some(x=>!Number.isInteger(x)||x<1||x>999))return{err:'Use whole numbers from 1 to 999, separated by commas or spaces.'};
  if(a.length<min||a.length>max)return{err:`Enter between ${min} and ${max} numbers.`};
  return{arr:a}};
export function useStepper(ms){
  const [frames,setF]=useState([]),[i,setI]=useState(0),[play,setP]=useState(false);
  useEffect(()=>{if(!play)return;if(i>=frames.length-1){setP(false);return}
    const t=setTimeout(()=>setI(x=>x+1),ms);return()=>clearTimeout(t)},[play,i,frames,ms]);
  return{frames,frame:frames[i],i,n:frames.length,play,
    load:(f,auto=false)=>{setF(f);setI(0);setP(auto)},
    next:()=>{setP(false);setI(x=>Math.min(x+1,frames.length-1))},
    prev:()=>{setP(false);setI(x=>Math.max(x-1,0))},
    toggle:()=>{if(i>=frames.length-1)setI(0);setP(p=>!p)},
    reset:()=>{setP(false);setI(0)}}}
export const Picker=({value,set,items})=><div className="tabs">{Object.entries(items).map(([k,n])=><button key={k} className={k===value?'on':''} onClick={()=>set(k)}>{n}</button>)}</div>;
export const Controls=({st,sp,setSp})=><div className="ctl">
  <button onClick={st.prev}>◀ Prev</button><button className="pri" onClick={st.toggle}>{st.play?'❚❚ Pause':'▶ Play'}</button><button onClick={st.next}>Next ▶</button><button onClick={st.reset}>↺ Reset</button>
  <label className="spd">Speed<input type="range" min="1" max="10" value={sp} onChange={e=>setSp(+e.target.value)}/></label>
  <span className="muted sm">Step {st.n?st.i+1:0} / {st.n}</span></div>;
const KW=/(\/\/.*|\b(?:function|let|const|for|while|if|else|return|break|continue|class|new|null|of|true|false)\b)/;
const hl=c=>c.split(KW).map((p,i)=>i%2?<span key={i} className={p[0]==='/'?'cm':'kw'}>{p}</span>:p);
export function Learn({id}){
  const D=DATA[id],[lang,setLang]=useState('en'),[pick,setPick]=useState(null);
  useEffect(()=>setPick(null),[id]);
  return <aside className="card learn">
    <h3>{D.n}</h3>
    <div className="tabs"><button className={lang==='en'?'on':''} onClick={()=>setLang('en')}>English</button><button className={lang==='hi'?'on':''} onClick={()=>setLang('hi')}>Hinglish</button></div>
    <p>{D[lang]}</p>
    <h4>Step by step</h4><ol>{D.steps.map(s=><li key={s}>{s}</li>)}</ol>
    <div className="cx"><div><small>Time</small><b>{D.time}</b></div><div><small>Space</small><b>{D.space}</b></div></div>
    <h4>Code (JavaScript)</h4><pre><code>{hl(D.code)}</code></pre>
    <h4>Quick quiz</h4><p>{D.q[0]}</p>
    {D.q[1].map((o,i)=><button key={o} className={'opt'+(pick!==null?(i===D.q[2]?' ok':i===pick?' bad':''):'')} onClick={()=>setPick(i)}>{o}</button>)}
    {pick!==null&&<p className={pick===D.q[2]?'ok-t':'err'}>{pick===D.q[2]?'Correct!':'Not quite — the right answer is highlighted.'}</p>}
  </aside>}
