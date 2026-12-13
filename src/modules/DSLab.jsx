import {useState} from 'react';
import {dsOp} from '../algos';
import {Learn,Picker} from '../ui';
const NAMES={array:'Array',stack:'Stack',queue:'Queue',list:'Linked List'};
const OPS={array:['Insert','Delete','Search'],stack:['Push','Pop','Search'],queue:['Enqueue','Dequeue','Search'],list:['Insert Head','Insert Tail','Insert At','Delete Value','Delete At','Search']};
const NEEDV=op=>!['Pop','Dequeue','Delete','Delete At'].includes(op),NEEDK=op=>['Insert','Delete','Insert At','Delete At'].includes(op);
const SAMPLE=[12,7,25,3];
export default function DSLab(){
  const [type,setType]=useState('array'),[L,setL]=useState(SAMPLE),[hl,setHl]=useState(-1),[msg,setMsg]=useState('Pick an operation below.'),[v,setV]=useState(''),[k,setK]=useState(''),[log,setLog]=useState([]);
  const pick=t=>{setType(t);setL(SAMPLE);setHl(-1);setLog([]);setMsg('Pick an operation below.')};
  const go=op=>{const val=Number(v),idx=Number(k);
    if(NEEDV(op)&&(!v.trim()||!Number.isInteger(val)))return setMsg('Enter a whole number in the Value box.');
    if(NEEDK(op)&&(!k.trim()||!Number.isInteger(idx)))return setMsg('Enter a whole number in the Index box.');
    const [nl,h,m]=dsOp(op,L,val,idx);setL(nl);setHl(h);setMsg(m);setLog(g=>[op+': '+m,...g].slice(0,5))};
  const n=L.length,tag=i=>type==='stack'?(i===n-1?'TOP':''):type==='queue'?(n===1?'FRONT · REAR':i===0?'FRONT':i===n-1?'REAR':''):type==='list'&&i===0?'HEAD':'';
  const needK=OPS[type].some(NEEDK);
  return <div className="layout"><div><section className="card">
    <Picker value={type} set={pick} items={NAMES}/>
    <div className={'ds '+type}>{!n&&<span className="muted">Empty — add a value.</span>}
      {L.map((x,i)=><div key={i} className="node"><div className={'cell'+(i===hl?' hl':'')}>{x}<small>{i}</small></div>{tag(i)&&<em>{tag(i)}</em>}{type==='list'&&<span className="arr">→</span>}</div>)}
      {type==='list'&&<span className="muted">NULL</span>}</div>
    <p className="msg">{msg}</p>
    <div className="row"><input type="text" inputMode="numeric" value={v} onChange={e=>setV(e.target.value)} placeholder="Value"/>{needK&&<input type="text" inputMode="numeric" value={k} onChange={e=>setK(e.target.value)} placeholder="Index"/>}</div>
    <div className="row">{OPS[type].map(op=><button key={op} className={op==='Search'?'':'pri'} onClick={()=>go(op)}>{op}</button>)}<button onClick={()=>pick(type)}>Reset</button></div>
    {log.length>0&&<><h4>What happened</h4><ul className="log">{log.map((l,i)=><li key={i}>{l}</li>)}</ul></>}
  </section></div><Learn id={type}/></div>}
