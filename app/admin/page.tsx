'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { useEffect, useState } from 'react';
import { Order, OrderStatus } from '@/types';
import { DEFAULT_TICKER_MESSAGES, fetchTickerMessages, getOrders, getTickerMessages, saveOrders, saveTickerMessages, sendDemoEmail } from '@/lib/storage';
import Link from 'next/link';

const statuses: OrderStatus[] = ['ממתין לתשלום', 'שולם', 'הוזמן', 'בטיפול', 'יצא למשלוח', 'הושלם', 'בוטל'];
const statusMessages: Record<OrderStatus, string> = {
  'ממתין לתשלום': 'הזמנתך נוצרה וממתינה לתשלום.',
  'שולם': 'התשלום עבור הזמנתך אושר בהצלחה.',
  'הוזמן': 'הזמנתך התקבלה בהצלחה.',
  'בטיפול': 'הזמנתך בטיפול צוות החנות.',
  'יצא למשלוח': 'הזמנתך יצאה למשלוח.',
  'הושלם': 'הזמנתך הושלמה בהצלחה.',
  'בוטל': 'הזמנתך בוטלה.',
};
const statusStyle: Record<OrderStatus,string>={
  'ממתין לתשלום':'bg-slate-50 text-slate-700 border-slate-100',
  'שולם':'bg-emerald-50 text-emerald-700 border-emerald-100',
  'הוזמן':'bg-blue-50 text-blue-700 border-blue-100',
  'בטיפול':'bg-amber-50 text-amber-700 border-amber-100',
  'יצא למשלוח':'bg-purple-50 text-purple-700 border-purple-100',
  'הושלם':'bg-emerald-50 text-emerald-700 border-emerald-100',
  'בוטל':'bg-red-50 text-red-700 border-red-100',
};

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [pw, setPw] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [tickerText,setTickerText]=useState('');
  const [saved,setSaved]=useState(false);
  useEffect(() => {setOrders(getOrders());setTickerText(getTickerMessages().join('\n'));fetchTickerMessages().then((messages)=>setTickerText(messages.join('\n')));}, []);
  function login() { if (pw === '123456') setOk(true); else alert('סיסמה שגויה'); }
  function change(id: string, status: OrderStatus) {
    const next = orders.map((o) => o.id === id ? { ...o, status, statusHistory: [...(o.statusHistory || []), { status, date: new Date().toISOString() }] } : o);
    setOrders(next); saveOrders(next);
    const order = next.find((o) => o.id === id);
    if (order) sendDemoEmail(order.customer.email, `עדכון הזמנה ${id}`, `הזמנתך מספר ${id}: ${statusMessages[status]}`);
    alert(`מייל עדכון דמו נוצר ללקוח: הזמנה ${id} עודכנה לסטטוס ${status}`);
  }
  async function saveTicker(){
    await saveTickerMessages(tickerText.split('\n'));
    setSaved(true);
    setTimeout(()=>setSaved(false),2500);
  }
  async function resetTicker(){
    setTickerText(DEFAULT_TICKER_MESSAGES.join('\n'));
    await saveTickerMessages(DEFAULT_TICKER_MESSAGES);
    setSaved(true);setTimeout(()=>setSaved(false),2500);
  }
  const totalOrders=orders.length;
  const completed=orders.filter((o)=>o.status==='הושלם').length;
  const inProgress=orders.filter((o)=>['ממתין לתשלום','שולם','הוזמן','בטיפול','יצא למשלוח'].includes(o.status)).length;
  return <><Header /><main className="max-w-7xl mx-auto p-4 py-8"><section className="hero-bg rounded-[2rem] text-white p-7 md:p-10 mb-7 overflow-hidden relative"><div className="absolute -left-20 -top-20 w-56 h-56 rounded-full bg-orange-500/20"></div><div className="relative"><span className="inline-flex bg-white/10 border border-white/15 rounded-full px-4 py-2 font-black">אזור מנהלים</span><h1 className="text-4xl md:text-5xl font-black mt-3">ניהול החנות והזמנות לקוחות</h1><p className="text-blue-100 mt-3 max-w-2xl">מסך ניהול מעוצב להזמנות, שינוי סטטוסים, חשבוניות ועדכון הודעות רצות באתר בזמן אמת.</p></div></section>{!ok ? <div className="card p-7 max-w-md mx-auto"><div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 to-orange-500 text-white grid place-items-center text-3xl mb-4">🔐</div><h2 className="text-3xl font-black text-brand mb-2">כניסת מנהל</h2><p className="mb-4 text-slate-600">כניסה עם סיסמת הדגמה לניהול החנות.</p><input className="input mb-3" type="password" placeholder="סיסמה" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && login()} /><button className="btn w-full" onClick={login}>כניסה למערכת</button><p className="text-sm text-slate-500 mt-3">סיסמת דמו: 123456</p></div> : <div className="space-y-6"><div className="grid md:grid-cols-3 gap-4"><div className="card p-5"><p className="text-slate-500">סה״כ הזמנות</p><b className="text-4xl text-brand">{totalOrders}</b></div><div className="card p-5"><p className="text-slate-500">בתהליך טיפול</p><b className="text-4xl text-brand">{inProgress}</b></div><div className="card p-5"><p className="text-slate-500">הושלמו</p><b className="text-4xl text-brand">{completed}</b></div></div>
  <section className="card p-6 bg-gradient-to-br from-white to-blue-50"><div className="grid lg:grid-cols-[1fr_1.2fr] gap-5 items-start"><div><span className="badge">📢 הודעות רצות</span><h2 className="text-3xl font-black text-brand mt-3">עריכת פס העדכונים העליון</h2><p className="text-slate-600 mt-2">כל שורה היא הודעה נפרדת. לאחר לחיצה על שמור, הלקוח יראה את ההודעות החדשות בפס הרץ בראש האתר באופן מיידי.</p><div className="flex flex-wrap gap-2 mt-4"><button className="btn" onClick={saveTicker}>שמור הודעות</button><button className="btn-secondary" onClick={resetTicker}>שחזור ברירת מחדל</button>{saved&&<span className="badge bg-emerald-50 text-emerald-700 border-emerald-100">נשמר בהצלחה</span>}</div></div><div><textarea className="input min-h-44 leading-8" value={tickerText} onChange={(e)=>setTickerText(e.target.value)} placeholder="כתבו כל הודעה בשורה נפרדת"/><div className="mt-3 rounded-2xl bg-orange-500 text-white p-3 overflow-hidden"><div className="ticker">🎉 {tickerText.split('\n').filter(Boolean).join(' | ')}</div></div></div></div></section>
  <section className="card p-4 md:p-6 overflow-auto"><div className="flex flex-wrap justify-between gap-3 items-center mb-4"><div><span className="badge">📦 הזמנות</span><h2 className="text-3xl font-black text-brand mt-2">טבלת ניהול הזמנות</h2></div><button className="btn-secondary" onClick={()=>setOrders(getOrders())}>רענון נתונים</button></div><table className="w-full text-sm min-w-[1050px]"><thead><tr className="bg-gradient-to-l from-blue-50 to-orange-50 text-brand"><th>מספר הזמנה</th><th>שם לקוח</th><th>טלפון</th><th>אימייל</th><th>כתובת</th><th>סוג משלוח</th><th>תאריך הזמנה</th><th>סטטוס</th><th>סכום</th><th>פעולות מנהל</th></tr></thead><tbody>{orders.map((o) => <tr className="border-b hover:bg-blue-50/40" key={o.id}><td className="font-black text-brand">#{o.id}</td><td>{o.customer.fullName}</td><td>{o.customer.phone}</td><td>{o.customer.email}</td><td>{o.customer.address}</td><td>{o.deliveryType}</td><td>{new Date(o.createdAt).toLocaleString('he-IL')}</td><td><span className={`inline-flex rounded-full border px-3 py-1 font-black ${statusStyle[o.status]}`}>{o.status}</span></td><td className="font-black">{o.total} ₪</td><td><select className="input min-w-36" value={o.status} onChange={(e) => change(o.id, e.target.value as OrderStatus)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>{['שולם','הושלם'].includes(o.status) && <Link className="btn mt-2" href={`/invoice?id=${o.id}`}>צפייה בחשבונית</Link>}</td></tr>)}</tbody></table>{orders.length === 0 && <div className="text-center p-10"><div className="text-6xl mb-3">📭</div><h3 className="text-2xl font-black text-brand">אין הזמנות עדיין</h3><p className="text-slate-500 mt-2">צרו הזמנה דרך אזור הלקוחות כדי לבדוק את מסך הניהול.</p></div>}</section></div>}</main><WhatsApp /><AIChat /></>;
}
