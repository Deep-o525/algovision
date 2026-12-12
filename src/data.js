const d=(n,en,hi,steps,time,space,code,q)=>({n,en,hi,steps,time,space,code,q});
export const DATA={
bubble:d('Bubble Sort','Compares neighbouring items and swaps them when they are in the wrong order. Each pass pushes the largest remaining item to the end.','Paas-paas ke elements compare karta hai aur galat order ho to swap karta hai. Har pass mein sabse bada element end tak pahunch jata hai.',['Compare a[j] with a[j+1]','Swap if a[j] > a[j+1]','After a pass, the largest unsorted item is in place','Stop when a pass makes no swap'],'Best O(n) · Avg/Worst O(n²)','O(1)',`function bubble(a){
  for(let i=0;i<a.length-1;i++){
    let swapped=false;
    for(let j=0;j<a.length-i-1;j++)
      if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swapped=true}
    if(!swapped)break; // already sorted
  }
}`,['Passes needed in the worst case for n items?',['n²','n − 1','log n'],1]),
selection:d('Selection Sort','Finds the smallest item in the unsorted part and swaps it to the front, then repeats for the rest.','Unsorted hisse mein se sabse chhota element dhoondh kar use aage ki sahi jagah par swap karta hai, phir baaki par repeat.',['Assume a[i] is the minimum','Scan the rest for a smaller item','Swap the minimum into index i','Move i forward'],'O(n²) in all cases','O(1)',`function selection(a){
  for(let i=0;i<a.length-1;i++){
    let m=i;
    for(let j=i+1;j<a.length;j++) if(a[j]<a[m]) m=j;
    [a[i],a[m]]=[a[m],a[i]];
  }
}`,['Maximum swaps made by selection sort?',['O(n²)','O(log n)','O(n)'],2]),
insertion:d('Insertion Sort','Grows a sorted left part by inserting each new item into its correct place, like arranging playing cards in your hand.','Left ka sorted hissa ek-ek element se badhata hai — jaise haath mein taash ke patte set karte hain.',['Take a[i] as the key','Compare it with items on its left','Move it left until it fits','Left part is now sorted'],'Best O(n) · Avg/Worst O(n²)','O(1)',`function insertion(a){
  for(let i=1;i<a.length;i++){
    let key=a[i],j=i-1;
    while(j>=0&&a[j]>key){a[j+1]=a[j];j--}
    a[j+1]=key;
  }
}`,['Insertion sort is fastest when the input is…',['reverse sorted','already sorted','random'],1]),
merge:d('Merge Sort','Splits the array in halves, sorts each half recursively, then merges the two sorted halves into one.','Array ko beech se todta hai, dono halves ko sort karta hai, phir dono sorted halves ko merge kar deta hai.',['Split into two halves','Sort each half recursively','Merge by repeatedly taking the smaller front item','One item is already sorted'],'O(n log n) in all cases','O(n)',`function mergeSort(a){
  if(a.length<2)return a;
  const m=a.length>>1,L=mergeSort(a.slice(0,m)),R=mergeSort(a.slice(m)),out=[];
  while(L.length&&R.length) out.push(L[0]<=R[0]?L.shift():R.shift());
  return [...out,...L,...R];
}`,['Which sort is stable AND always O(n log n)?',['Quick sort','Selection sort','Merge sort'],2]),
quick:d('Quick Sort','Picks a pivot, moves smaller items to its left and larger to its right, then sorts both sides recursively.','Ek pivot chunta hai, usse chhote elements left aur bade right bhejta hai, phir dono taraf recursion lagata hai.',['Choose the last item as pivot','Move items smaller than pivot to the left','Place pivot in its final position','Recurse on both sides'],'Best/Avg O(n log n) · Worst O(n²)','O(log n) stack',`function quick(a,l=0,r=a.length-1){
  if(l>=r)return;
  let p=a[r],i=l;
  for(let j=l;j<r;j++) if(a[j]<p){[a[i],a[j]]=[a[j],a[i]];i++}
  [a[i],a[r]]=[a[r],a[i]];
  quick(a,l,i-1);quick(a,i+1,r);
}`,['Quick sort hits its worst case when…',['pivot is always the min or max','the array is random','n is small'],0]),
linear:d('Linear Search','Checks items one by one from the start until the target is found or the list ends. Works on unsorted data.','Shuru se ek-ek element check karta hai jab tak target mil na jaye ya list khatam na ho. Unsorted data par bhi chalta hai.',['Start at index 0','Compare the item with the target','Match → stop, found','End of list → not found'],'Best O(1) · Worst O(n)','O(1)',`function linear(a,t){
  for(let i=0;i<a.length;i++) if(a[i]===t) return i;
  return -1;
}`,['Does linear search need a sorted array?',['Yes','No','Only for numbers'],1]),
binary:d('Binary Search','Needs a sorted array. Look at the middle: if the target is smaller go left, if larger go right. The range halves every step.','Sorted array chahiye. Beech ka element dekho: target chhota ho to left, bada ho to right — har step mein range aadhi.',['lo = 0, hi = n − 1','mid = ⌊(lo + hi) / 2⌋','Equal → found; smaller → hi = mid − 1; larger → lo = mid + 1','lo > hi → not found'],'Best O(1) · Worst O(log n)','O(1)',`function binary(a,t){
  let lo=0,hi=a.length-1;
  while(lo<=hi){
    const mid=(lo+hi)>>1;
    if(a[mid]===t)return mid;
    if(a[mid]<t)lo=mid+1; else hi=mid-1;
  }
  return -1;
}`,['Max comparisons to search 1000 sorted items?',['~500','~10','~1000'],1]),
bfs:d('Breadth-First Search','Explores level by level using a queue. When every move costs the same, it always finds a shortest path.','Queue se level-by-level explore karta hai. Jab har move ka cost barabar ho, shortest path hamesha milta hai.',['Put start in the queue','Take the front cell and visit it','Add unvisited neighbours to the back','Stop at the end cell, trace parents back'],'O(V + E)','O(V)',`function bfs(start,end){
  const q=[start],prev=new Map([[start,null]]);
  while(q.length){
    const u=q.shift();
    if(u===end)break;
    for(const v of neighbours(u))
      if(!prev.has(v)){prev.set(v,u);q.push(v)}
  }
  return prev; // trace back from end
}`,['BFS uses which structure?',['Stack','Heap','Queue'],2]),
dfs:d('Depth-First Search','Goes as deep as possible along one route using a stack, then backtracks. It finds a path, but not necessarily the shortest.','Stack se ek raste par jitna ho sake andar tak jata hai, phir wapas aata hai. Path milta hai, par shortest hona zaroori nahi.',['Push start on the stack','Pop a cell and visit it','Push its unvisited neighbours','Dead end → backtrack by popping'],'O(V + E)','O(V)',`function dfs(start,end){
  const st=[start],prev=new Map([[start,null]]),seen=new Set();
  while(st.length){
    const u=st.pop();
    if(seen.has(u))continue; seen.add(u);
    if(u===end)break;
    for(const v of neighbours(u))
      if(!seen.has(v)){prev.set(v,u);st.push(v)}
  }
  return prev;
}`,['Does DFS guarantee the shortest path?',['Yes','No','Only with no walls'],1]),
dijkstra:d('Dijkstra','Always expands the cheapest-known cell next. Guarantees shortest paths for non-negative costs. Here every step costs 1, so it explores like BFS.','Hamesha sabse kam cost wale cell ko pehle expand karta hai. Non-negative cost mein shortest path guarantee. Yahan har step ka cost 1 hai, isliye BFS jaisa chalta hai.',['dist[start] = 0','Pick the unvisited cell with the smallest dist','Relax neighbours: dist + 1','Stop when the end cell is picked'],'O(V²) here · O((V+E) log V) with a heap','O(V)',`function dijkstra(start,end){
  const dist=new Map([[start,0]]),done=new Set();
  while(true){
    const u=cheapestNotDone(dist,done); // smallest dist
    if(u===undefined||u===end)break;
    done.add(u);
    for(const v of neighbours(u))
      if(!dist.has(v)||dist.get(u)+1<dist.get(v)) dist.set(v,dist.get(u)+1);
  }
}`,['Dijkstra breaks when the graph has…',['negative edge weights','walls','a large grid'],0]),
astar:d('A* Search','Like Dijkstra, but picks the cell with the smallest cost-so-far + estimate to the goal (Manhattan distance), so it heads toward the goal and visits fewer cells.','Dijkstra jaisa hai, par ab cost + goal tak ka estimate (Manhattan distance) dekhta hai, isliye goal ki taraf jaata hai aur kam cells visit karta hai.',['f = g + h for each open cell','Pick the cell with the smallest f','Relax neighbours','Stop when the end cell is picked'],'O(V²) here · depends on the heuristic','O(V)',`const h=c=>Math.abs(c.r-end.r)+Math.abs(c.c-end.c); // Manhattan
const f=c=>dist.get(c)+h(c);                         // g + h
// Same loop as Dijkstra, but choose the open cell
// with the smallest f(c) instead of the smallest dist.`,['A* picks the open cell with the smallest…',['g only','h only','g + h'],2]),
array:d('Array','Items live in one block of memory and are read instantly by index. Inserting or deleting in the middle shifts the other items.','Elements ek hi memory block mein hote hain aur index se turant mil jaate hain. Beech mein insert/delete karne par baaki elements shift hote hain.',['Read a[i] directly','Insert: shift right, then place','Delete: remove, then shift left','Search: scan one by one'],'Access O(1) · Insert/Delete/Search O(n)','O(n)',`const a=[10,20,30];
a[1];             // read: O(1)
a.splice(1,0,15); // insert at 1: shifts right, O(n)
a.splice(2,1);    // delete at 2: shifts left, O(n)
a.indexOf(30);    // search: O(n)`,['Time to read a[5] in an array?',['O(1)','O(n)','O(log n)'],0]),
stack:d('Stack','Last In, First Out (LIFO). You only add and remove at the top, like a pile of plates.','Last In, First Out (LIFO). Sirf top se add aur remove hota hai, jaise plates ka dher.',['Push: place item on top','Pop: remove the top item','Pop on empty = underflow','Push on full = overflow'],'Push/Pop O(1) · Search O(n)','O(n)',`const s=[];
s.push(5); s.push(9); // push on top
s.pop();              // 9 (last in, first out)
s[s.length-1];        // peek top`,['Push 1, 2, 3 then pop. What comes out?',['1','3','2'],1]),
queue:d('Queue','First In, First Out (FIFO). Items join at the rear and leave from the front, like a ticket line.','First In, First Out (FIFO). Elements rear se judte hain aur front se nikalte hain, jaise ticket ki line.',['Enqueue: add at the rear','Dequeue: remove from the front','Dequeue on empty = underflow','Order of leaving = order of arrival'],'Enqueue/Dequeue O(1) · Search O(n)','O(n)',`const q=[];
q.push(5); q.push(9); // enqueue at rear
q.shift();            // 5 (first in, first out)
q[0];                 // front`,['Enqueue 1, 2, 3 then dequeue. What comes out?',['3','2','1'],2]),
list:d('Linked List','Nodes hold a value and a pointer to the next node. Insert at the head is instant; reaching the middle or tail means walking from the head.','Har node mein value aur agle node ka pointer hota hai. Head par insert turant hota hai; beech ya tail tak pahunchne ke liye head se chalna padta hai.',['Insert head: new node points to old head','Insert tail: walk to the last node, link','Delete: re-link previous node to next','Search: follow next pointers'],'Insert head O(1) · Tail/Search/Delete O(n)','O(n)',`class Node{constructor(v){this.val=v;this.next=null}}
function insertHead(head,v){
  const n=new Node(v); n.next=head; return n; // O(1)
}
function search(head,v){
  for(let c=head;c;c=c.next) if(c.val===v) return c;
  return null; // O(n)
}`,['Insert at the head of a linked list costs…',['O(n)','O(1)','O(log n)'],1])};
