import {useState} from 'react';
import Sorting from './modules/Sorting';
import Searching from './modules/Searching';
import Pathfinding from './modules/Pathfinding';
import DSLab from './modules/DSLab';
const TABS=[['sort','Sorting',Sorting],['search','Searching',Searching],['path','Pathfinding',Pathfinding],['ds','Data Structures',DSLab]];
export default function App(){
  const [t,setT]=useState('sort');const Cur=TABS.find(x=>x[0]===t)[2];
  return <><header><div className="brand"><b>Algo<i>Vision</i></b><span>Understand. Visualize. Master.</span></div>
    <nav>{TABS.map(([k,n])=><button key={k} className={k===t?'on':''} onClick={()=>setT(k)}>{n}</button>)}</nav></header>
    <main><Cur/></main></>;
}
