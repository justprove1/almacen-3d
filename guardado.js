// Guarda los cambios en el navegador de cada visitante (localStorage) y parte de datos.js.
{
const KEY='almacen-3d', copy=x=>JSON.parse(JSON.stringify(x));
let D; try{D=JSON.parse(localStorage.getItem(KEY))}catch{} if(!D?.piles)D=copy(window.ALMACEN);
const subs=[], one=(c,id)=>c==='config'?(id==='room'?D.room:undefined):D.piles[id];
const snap=(c,id)=>{const v=one(c,id);return{id,exists:!!v,data:()=>copy(v),metadata:{fromCache:false}}};
const all=()=>({docs:Object.keys(D.piles).map(id=>snap('piles',id)),metadata:{fromCache:false}});
const keep=()=>{localStorage.setItem(KEY,JSON.stringify(D));subs.forEach(f=>f(all()))};
const db={
 doc(path){const [c,id]=path.split('/');return{
  async set(v){if(c==='config')D.room=copy(v);else D.piles[id]=copy(v);keep()},
  async delete(){delete D.piles[id];keep()},
  async get(){return snap(c,id)},
  onSnapshot(f){f(snap(c,id))}}},
 collection(){return{onSnapshot(f){subs.push(f);f(all())}}}};
window.claude={use:async n=>n==='db'?db:null};
}
