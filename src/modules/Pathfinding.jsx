import {useState,useRef} from 'react';
import {findPath} from '../algos';
import {useStepper,Controls,delay,Learn,Picker} from '../ui';
const R=15,C=20,id=(r,c)=>r*C+c,S0=id(7,3),E0=id(7,16);
export default function Pathfinding(){
  const [algo,setAlgo]=useState('bfs'),[walls,setW]=useState(new Set()),[s,setS]=useState(S0),[e,setE]=useState(E0),[mode,setMode]=useState('wall'),[sp,setSp]=useState(8),[none,setNone]=useState(false);
  const st=useStepper(delay(sp)),drag=useRef(null);
  const edit=()=>{if(st.n)st.load([])};
  const wallAt=(i,add)=>{if(i===s||i===e)return;edit();setW(w=>{const n=new Set(w);add?n.add(i):n.delete(i);return n})};
  const down=i=>{
    if(mode!=='wall'){if(i===(mode==='start'?e:s))return;edit();setW(w=>{const n=new Set(w);n.delete(i);return n});mode==='start'?setS(i):setE(i);return}
    drag.current=!walls.has(i);wallAt(i,drag.current)};
  const cell=ev=>{const el=document.elementFromPoint(ev.clientX,ev.clientY);return el&&el.dataset.c!==undefined?+el.dataset.c:null};
  const run=()=>{const r=findPath(algo,walls,R,C,s,e);setNone(!r.found);st.load([...r.vis.map(c=>({t:'v',c})),...r.path.map(c=>({t:'p',c}))],true)};
  const V=new Set(),P=new Set();st.frames.slice(0,st.i+1).forEach(f=>(f.t==='v'?V:P).add(f.c));
  const end=st.n&&st.i===st.n-1,cur=st.frame&&st.frame.c;
  const msg=!st.frame?'Draw walls, then press Visualize.':end&&none?'No path exists — the walls block every route.':st.frame.t==='v'?`Visiting cell (row ${(cur/C)|0}, col ${cur%C})`:'Tracing the final path back from the end.';
  const st2={...st,toggle:()=>st.n?st.toggle():run()};
  return <div className="layout"><div><section className="card">
    <Picker value={algo} set={a=>{setAlgo(a);edit()}} items={{bfs:'BFS',dfs:'DFS',dijkstra:'Dijkstra',astar:'A*'}}/>
    <div className="row"><button className="pri" onClick={run}>Visualize</button><button onClick={()=>st.load([])}>Clear path</button><button onClick={()=>{st.load([]);setW(new Set());setS(S0);setE(E0)}}>Reset grid</button></div>
    <Picker value={mode} set={setMode} items={{wall:'Draw walls',start:'Move start',end:'Move end'}}/>
    <div className="grid" style={{gridTemplateColumns:`repeat(${C},1fr)`}}
      onPointerDown={ev=>{const i=cell(ev);if(i!==null)down(i)}}
      onPointerMove={ev=>{if(drag.current===null)return;const i=cell(ev);if(i!==null)wallAt(i,drag.current)}}
      onPointerUp={()=>{drag.current=null}} onPointerLeave={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
      {Array.from({length:R*C},(_,i)=><div key={i} data-c={i} className={'g '+(i===s?'start':i===e?'end':walls.has(i)?'wall':P.has(i)?'path':V.has(i)?'vis':'')+(i===cur&&!end?' cur':'')}/>)}
    </div>
    <p className="msg">{msg}</p>
    <p className="muted sm">Green = start · Red = end · Grey = wall · Blue = visited · Amber = shortest path found. Tap or drag on the grid.</p>
    <p className="sm">Visited: <b>{V.size}</b>{end&&!none?<> · Path length: <b>{P.size-1}</b> steps</>:null}</p>
    <Controls st={st2} sp={sp} setSp={setSp}/>
  </section></div><Learn id={algo}/></div>}
