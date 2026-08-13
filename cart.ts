export type CartItem={id:string;name:string;price:number;quantity:number};
const KEY="iconic_demo_cart";
export function getCart():CartItem[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return[]}}
export function saveCart(c:CartItem[]){localStorage.setItem(KEY,JSON.stringify(c));window.dispatchEvent(new Event("cartchange"))}
export function addCart(p:CartItem){const c=getCart();const x=c.find(i=>i.id===p.id);if(x)x.quantity++;else c.push({...p});saveCart(c)}
export function removeCart(id:string){saveCart(getCart().filter(x=>x.id!==id))}
export function totalCart(){return getCart().reduce((s,x)=>s+x.price*x.quantity,0)}
