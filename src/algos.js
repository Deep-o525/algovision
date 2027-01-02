const wrap=fn=>a=>{a=[...a];const f=[],d=[];
  const P=(cmp,sw,msg)=>f.push({a:[...a],cmp,sw,done:[...d],msg});
  P([],[],'Initial array. Press Play or Next.');fn(a,P,d);
  d.length=0;a.forEach((_,i)=>d.push(i));P([],[],'Sorted ✔');return f};
export const sorts={
bubble:wrap((a,P,d)=>{const n=a.length;for(let i=0;i<n-1;i++){let s=0;for(let j=0;j<n-i-1;j++){P([j,j+1],[],`Compare ${a[j]} and ${a[j+1]}`);if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];s=1;P([],[j,j+1],`Swapped → ${a[j]}, ${a[j+1]}`)}}d.push(n-i-1);if(!s)break}}),
selection:wrap((a,P,d)=>{const n=a.length;for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){P([m,j],[],`Compare ${a[j]} with current minimum ${a[m]}`);if(a[j]<a[m])m=j}if(m!==i){[a[i],a[m]]=[a[m],a[i]];P([],[i,m],`Swapped minimum ${a[i]} into index ${i}`)}d.push(i)}}),
insertion:wrap((a,P,d)=>{d.push(0);for(let i=1;i<a.length;i++){for(let j=i;j>0;j--){P([j-1,j],[],`Compare ${a[j-1]} and ${a[j]}`);if(a[j-1]<=a[j])break;[a[j-1],a[j]]=[a[j],a[j-1]];P([],[j-1,j],`Moved ${a[j]} one step right`)}d.push(i)}}),
merge:wrap((a,P,d)=>{const ms=(l,r)=>{if(l>=r)return;const m=(l+r)>>1;ms(l,m);ms(m+1,r);
  const L=a.slice(l,m+1),R=a.slice(m+1,r+1);let i=0,j=0,k=l;
  const put=v=>{a[k]=v;if(l===0&&r===a.length-1)d.push(k);P([],[k],`Write ${v} at index ${k}`);k++};
  while(i<L.length&&j<R.length){P([l+i,m+1+j],[],`Compare ${L[i]} (left) and ${R[j]} (right)`);put(L[i]<=R[j]?L[i++]:R[j++])}
  while(i<L.length)put(L[i++]);while(j<R.length)put(R[j++])};ms(0,a.length-1)}),
quick:wrap((a,P,d)=>{const qs=(l,r)=>{if(l>r)return;if(l===r){d.push(l);return}const p=a[r];let i=l;
  for(let j=l;j<r;j++){P([j,r],[],`Compare ${a[j]} with pivot ${p}`);if(a[j]<p){if(i!==j){[a[i],a[j]]=[a[j],a[i]];P([],[i,j],`Swap ${a[i]} ↔ ${a[j]} (smaller goes left)`)}i++}}
  if(i!==r){[a[i],a[r]]=[a[r],a[i]];P([],[i,r],`Pivot ${p} placed at index ${i}`)}d.push(i);qs(l,i-1);qs(i+1,r)};qs(0,a.length-1)})};
export const searches={
linear:(a,t)=>{const f=[];for(let i=0;i<a.length;i++){f.push({cur:i,msg:`Is a[${i}] = ${a[i]} equal to ${t}?`});if(a[i]===t){f.push({cur:i,found:i,msg:`Found ${t} at index ${i} after ${i+1} comparison(s).`});return f}}f.push({found:-1,msg:`${t} not found after ${a.length} comparison(s).`});return f},
binary:(a,t)=>{const f=[];let lo=0,hi=a.length-1,c=0;while(lo<=hi){const m=(lo+hi)>>1;c++;f.push({lo,hi,cur:m,msg:`lo=${lo}, hi=${hi}, mid=${m}: a[${m}]=${a[m]} vs ${t}`});if(a[m]===t){f.push({lo,hi,cur:m,found:m,msg:`Found ${t} at index ${m} after ${c} comparison(s).`});return f}if(a[m]<t)lo=m+1;else hi=m-1}f.push({lo:1,hi:0,found:-1,msg:`${t} not found after ${c} comparison(s) (lo > hi).`});return f}};
export function findPath(algo,walls,R,C,s,e){
  const nb=i=>{const r=(i/C)|0,c=i%C;return[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([y,x])=>y>=0&&y<R&&x>=0&&x<C&&!walls.has(y*C+x)).map(([y,x])=>y*C+x)};
  const h=i=>Math.abs(((i/C)|0)-((e/C)|0))+Math.abs(i%C-e%C);
  const prev={},vis=[];
  if(algo==='bfs'){
    // Use a head index instead of Array.shift() to keep queue removal O(1).
    const q=[s],seen=new Set([s]);let head=0;
    while(head<q.length){const u=q[head++];vis.push(u);if(u===e)break;for(const v of nb(u))if(!seen.has(v)){seen.add(v);prev[v]=u;q.push(v)}}
  }
  else if(algo==='dfs'){
    // Mark nodes when they are pushed, so each node gets one stable parent.
    const st=[s],seen=new Set([s]);
    while(st.length){
      const u=st.pop();vis.push(u);if(u===e)break;
      for(const v of nb(u).reverse())if(!seen.has(v)){
        seen.add(v);prev[v]=u;st.push(v);
      }
    }
  }
  else{const dist={[s]:0},open=[s],done=new Set(),f=i=>dist[i]+(algo==='astar'?h(i):0);
    while(open.length){let b=0;for(let k=1;k<open.length;k++)if(f(open[k])<f(open[b]))b=k;const u=open.splice(b,1)[0];if(done.has(u))continue;done.add(u);vis.push(u);if(u===e)break;
      for(const v of nb(u)){const d=dist[u]+1;if(dist[v]===undefined||d<dist[v]){dist[v]=d;prev[v]=u;open.push(v)}}}}
  const found=vis[vis.length-1]===e,path=[];if(found)for(let c=e;c!==undefined;c=prev[c])path.unshift(c);
  return{vis,path,found}}
export function dsOp(op,L,v,k){
  const n=L.length,F=m=>[L,-1,m];
  const ins=(i,m)=>n>=10?F('Overflow: capacity (10) is full.'):[[...L.slice(0,i),v,...L.slice(i)],i,m||`Inserted ${v} at index ${i}; ${n-i} item(s) shifted right.`];
  const del=(i,m)=>i<0||i>=n?F(n?`Index must be 0–${n-1}.`:'Underflow: nothing to remove.'):[L.filter((_,j)=>j!==i),-1,m||`Removed ${L[i]} from index ${i}; ${n-1-i} item(s) shifted left.`];
  switch(op){
    case'Insert':case'Insert At':return k<0||k>n?F(`Index must be 0–${n}.`):ins(k);
    case'Insert Head':return ins(0,`New node ${v} becomes HEAD and points to the old head. No shifting needed.`);
    case'Insert Tail':return ins(n,`Walked ${n} node(s) to the tail and linked ${v} at the end.`);
    case'Push':return ins(n,`Pushed ${v} on TOP (LIFO). Size is now ${n+1}.`);
    case'Enqueue':return ins(n,`Enqueued ${v} at REAR (FIFO). Size is now ${n+1}.`);
    case'Pop':return del(n-1,`Popped ${L[n-1]} from TOP. New top: ${n>1?L[n-2]:'none'}.`);
    case'Dequeue':return del(0,`Dequeued ${L[0]} from FRONT. New front: ${n>1?L[1]:'none'}.`);
    case'Delete':case'Delete At':return del(k);
    case'Delete Value':{const i=L.indexOf(v);return i<0?F(`${v} not found — nothing deleted.`):del(i,`Found ${v} at position ${i}; unlinked it and joined its neighbours.`)}
    default:{const i=L.indexOf(v);return[L,i,i<0?`${v} not found after ${n} comparison(s).`:`Found ${v} at index ${i} after ${i+1} comparison(s).`]}}}
