'use client';
import { useEffect, useRef, useState } from 'react';
import { products } from '@/lib/products';
import { getCart, saveCart } from '@/lib/storage';
import { Product } from '@/types';
import Link from 'next/link';

function normalize(text:string){return text.toLowerCase().replace(/[״"'.,!?]/g,' ').replace(/\s+/g,' ').trim();}
function addToCart(product: Product, qty=1){
  const cart=getCart();
  const exists=cart.find((x)=>x.id===product.id);
  const next=exists?cart.map((x)=>x.id===product.id?{...x,qty:x.qty+qty}:x):[...cart,{...product,qty}];
  saveCart(next);
}
function findProduct(q:string){
  const n=normalize(q);
  const words=n.split(' ').filter((w)=>w.length>2 && !['הוסף','תוסיף','להוסיף','לסל','עגלה','אני','צריך','רוצה'].includes(w));
  const scored=products.map((p)=>{
    const hay=normalize(`${p.name} ${p.description} ${p.category} ${p.color||''} ${p.volume||''}`);
    let score=0;
    if(hay.includes(n))score+=8;
    words.forEach((w)=>{if(hay.includes(w))score+=2});
    if(p.color&&n.includes(p.color))score+=3;
    if(p.volume&&n.includes(p.volume))score+=3;
    return {p,score};
  }).sort((a,b)=>b.score-a.score);
  return scored[0]?.score>0?scored[0].p:null;
}
function quantityFrom(q:string){const m=q.match(/(?:כמות|יחידות|תוסיף|הוסף|להוסיף)?\s*(\d+)/);return m?Math.max(1,Number(m[1])):1;}
function RobotIcon(){return <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-300 via-blue-500 to-orange-500 shadow-lg"><svg viewBox="0 0 64 64" className="w-8 h-8" aria-hidden="true"><rect x="12" y="20" width="40" height="32" rx="12" fill="white"/><path d="M22 36c3 4 7 6 10 6s7-2 10-6" stroke="#0f6ed0" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="24" cy="32" r="4" fill="#071a35"/><circle cx="40" cy="32" r="4" fill="#071a35"/><path d="M32 20v-7" stroke="white" strokeWidth="4" strokeLinecap="round"/><circle cx="32" cy="10" r="4" fill="#ff8a3d"/></svg></span>}

export default function AIChat(){
  const [open,setOpen]=useState(true);
  const [msg,setMsg]=useState('');
  const [lastProduct,setLastProduct]=useState<Product|null>(null);
  const endRef=useRef<HTMLDivElement|null>(null);
  const [log,setLog]=useState<{role:'user'|'bot';text:string}[]>([
    {role:'bot',text:'היי, אני שחר העוזר הוירטואל שלך. אשמח לסייע בצורה מקצועית במציאת מוצרים, התאמת כלי עבודה, חישוב כמויות צבע והוספת מוצרים לסל.'}
  ]);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:'smooth'});},[log,open]);

  function answer(q:string){
    const n=normalize(q);
    const wantsAdd=/(הוסף|תוסיף|להוסיף|שים|תכניס|תעביר|צרף).*(סל|עגלה)|^(הוסף|תוסיף|להוסיף|שים|תכניס|צרף)/.test(n);
    const yes=/^(כן|כן תודה|אפשר|יאללה|בסדר|מאשר|תוסיף|הוסף)/.test(n);
    const infoQuestion=/(כמה|ליטר|חישוב|שטח|קיר|חדר|איך מחשבים|מחשבון)/.test(n);

    if(infoQuestion && !wantsAdd){
      return 'בשמחה. לחישוב כמות צבע: מחשבים שטח קירות במ״ר, מכפילים במספר שכבות ומחלקים בכיסוי ממוצע של כ־10 מ״ר לליטר. באתר יש מחשבון צבע שמחשב זאת בצורה נוחה לפי מידות החדר.';
    }
    if((yes||wantsAdd)&&lastProduct && !findProduct(q)){
      const qty=quantityFrom(n);
      addToCart(lastProduct,qty);
      return `בוצע. הוספתי לסל את ${lastProduct.name}${qty>1?` בכמות ${qty}`:''}. ניתן להמשיך לעגלה או לבקש ממני מוצר נוסף.`;
    }
    const found=findProduct(q);
    if(found && wantsAdd){
      const qty=quantityFrom(n);
      addToCart(found,qty);
      setLastProduct(found);
      return `המוצר נוסף לעגלה בהצלחה: ${found.name}${qty>1?` בכמות ${qty}`:''}. המחיר בפרויקט הדמו הוא ${found.price} ₪.`;
    }
    if(found){
      setLastProduct(found);
      return `מצאתי מוצר מתאים: ${found.name}. ${found.description} המחיר בפרויקט הדמו: ${found.price} ₪. תרצה שאוסיף אותו לסל?`;
    }
    if(/שלום|היי|בוקר|ערב/.test(n))return 'שלום, אשמח לעזור. אפשר לכתוב למשל: “הוסף לסל צבע לבן”, “תוסיף לי רולר” או “כמה ליטר צבע אני צריך?”.';
    return 'כדי לעזור בצורה מדויקת, כתבו שם מוצר, צבע, נפח או כלי עבודה. אם תרצו שאוסיף לסל, כתבו למשל: “הוסף לסל מברשת צבע”.';
  }
  function send(){const q=msg.trim();if(!q)return;const ans=answer(q);setLog((prev)=>[...prev,{role:'user',text:q},{role:'bot',text:ans}]);setMsg('')}
  if(!open)return <button aria-label="פתיחת צ׳אט" onClick={()=>setOpen(true)} className="no-print fixed right-5 bottom-5 z-40 grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-[#071a35] to-[#0f6ed0] text-white shadow-2xl ring-4 ring-orange-400/80 transition hover:scale-105"><RobotIcon /></button>;
  return <div className="no-print fixed right-5 bottom-5 z-40 w-[24rem] max-w-[92vw] overflow-hidden rounded-[1.75rem] bg-white shadow-2xl border border-blue-100">
    <div className="bg-gradient-to-l from-[#071a35] to-[#0f4f9b] text-white p-4 flex justify-between items-center">
      <div className="flex items-center gap-3"><RobotIcon/><div><b>שחר העוזר הוירטואל שלך</b><p className="text-xs text-blue-100">● זמין · חיפוש מוצרים והוספה לסל</p></div></div>
      <button aria-label="סגירת צ׳אט" className="text-2xl text-white/80 hover:text-white" onClick={()=>setOpen(false)}>×</button>
    </div>
    <div className="h-80 overflow-auto bg-gradient-to-b from-slate-50 to-white p-4 text-sm space-y-3 chat-scroll">{log.map((x,i)=><p key={i} className={x.role==='user'?'mr-auto bg-blue-50 border border-blue-100 rounded-2xl p-3 max-w-[82%]':'ml-auto bg-[#071a35] text-white rounded-2xl p-3 max-w-[88%]'}>{x.text}</p>)}<div ref={endRef}/></div>
    <div className="px-4 py-2 flex gap-2 overflow-x-auto chat-scroll text-xs"><button onClick={()=>setMsg('הוסף לסל צבע אפור טמבור 20 ליטר')} className="badge whitespace-nowrap">הוסף צבע אפור</button><button onClick={()=>setMsg('הוסף לסל מברשת צבע')} className="badge whitespace-nowrap">הוסף מברשת</button><button onClick={()=>setMsg('כמה ליטר אני צריך?')} className="badge whitespace-nowrap">חישוב ליטרים</button><Link href="/cart" className="badge whitespace-nowrap">פתח עגלה</Link></div>
    <div className="flex gap-2 p-4 border-t"><input className="input" value={msg} onChange={(e)=>setMsg(e.target.value)} onKeyDown={(e)=>e.key==='Enter'&&send()} placeholder="כתבו בקשה, למשל: הוסף מברשת לסל..."/><button className="btn-blue" onClick={send}>שלח</button></div>
  </div>;
}
