import {useState,useEffect} from 'react';
import {searches} from '../algos';
import {useStepper,Controls,delay,parseList,Learn,Picker} from '../ui';
export default function Searching(){
  const [algo,setAlgo]=useState('linear'),[txt,setTxt]=useState('42, 7, 19, 88, 63, 25, 51, 14'),[tt,setTt]=useState('63'),[arr,setArr]=useState([]),[err,setErr]=useState(''),[sp,setSp]=useState(4);
  const st=useStepper(delay(sp));
  const go=auto=>{const r=parseList(txt,1,20),t=Number(tt);
    if(r.err)return setErr(r.err);
    if(!tt.trim()||!Number.isInteger(t))return setErr('Target must be a whole number.');
    setErr('');const a=algo==='binary'?[...r.arr].sort((x,y)=>x-y):r.arr;setArr(a);st.load(searches[algo](a,t),auto)};
  useEffect(()=>{go(false)},[algo]);
  const f=st.frame||{},end=st.n&&st.i===st.n-1;
  return <div className="layout"><div><section className="card">
    <Picker value={algo} set={setAlgo} items={{linear:'Linear Search',binary:'Binary Search'}}/>
    <div className="boxes">{arr.map((v,i)=>{let c='cell';
      if(f.found===i)c+=' hl found';else if(f.cur===i)c+=' hl';
      else if(algo==='binary'&&f.lo!==undefined&&(i<f.lo||i>f.hi))c+=' dim';
      else if(algo==='linear'&&(f.found===-1||i<f.cur))c+=' seen';
      return <div key={i} className={c}>{v}<small>{i}</small></div>})}</div>
    <p className="msg">{f.msg}</p>
    {end?<p className={f.found>=0?'ok-t':'err'}>{f.found>=0?'✔ Found at index '+f.found:'✘ Not found'}</p>:null}
    {algo==='binary'&&<p className="muted sm">Binary search needs sorted data, so your array is sorted first.</p>}
    <Controls st={st} sp={sp} setSp={setSp}/>
    <div className="row"><input type="text" value={txt} onChange={e=>setTxt(e.target.value)} placeholder="Array: 4, 8, 15 (1–20 numbers, 1–999)"/></div>
    <div className="row"><input type="text" inputMode="numeric" value={tt} onChange={e=>setTt(e.target.value)} placeholder="Target"/><button className="pri" onClick={()=>go(true)}>Search</button></div>
    {err&&<p className="err">{err}</p>}
  </section></div><Learn id={algo}/></div>}
