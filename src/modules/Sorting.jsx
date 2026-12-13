import {useState,useEffect} from 'react';
import {sorts} from '../algos';
import {useStepper,Controls,delay,parseList,Learn,Picker} from '../ui';
const NAMES={bubble:'Bubble',selection:'Selection',insertion:'Insertion',merge:'Merge',quick:'Quick'};
const rnd=()=>Array.from({length:14},()=>1+Math.floor(Math.random()*99));
export default function Sorting(){
  const [algo,setAlgo]=useState('bubble'),[arr,setArr]=useState(rnd),[txt,setTxt]=useState(''),[err,setErr]=useState(''),[sp,setSp]=useState(6);
  const st=useStepper(delay(sp));
  useEffect(()=>{st.load(sorts[algo](arr))},[algo,arr]);
  const f=st.frame||{a:arr,cmp:[],sw:[],done:[],msg:''},mx=Math.max(...f.a);
  const use=()=>{const r=parseList(txt,2,30);if(r.err)return setErr(r.err);setErr('');setArr(r.arr)};
  return <div className="layout"><div><section className="card">
    <Picker value={algo} set={setAlgo} items={NAMES}/>
    <div className="bars">{f.a.map((v,i)=><div key={i} className={'bar '+(f.sw.includes(i)?'sw':f.cmp.includes(i)?'cmp':f.done.includes(i)?'ok':'')} style={{height:(v/mx*100)+'%'}}>{f.a.length<=20&&<span>{v}</span>}</div>)}</div>
    <p className="msg">{f.msg}</p>
    <p className="muted sm">Blue = comparing · Amber = swap / write · Green = sorted</p>
    <Controls st={st} sp={sp} setSp={setSp}/>
    <div className="row"><button onClick={()=>{setErr('');setArr(rnd())}}>Random array</button></div>
    <div className="row"><input type="text" value={txt} placeholder="Custom: 5, 3, 9, 1 (2–30 numbers, 1–999)" onChange={e=>setTxt(e.target.value)} onKeyDown={e=>e.key==='Enter'&&use()}/><button onClick={use}>Use array</button></div>
    {err&&<p className="err">{err}</p>}
  </section></div><Learn id={algo}/></div>}
