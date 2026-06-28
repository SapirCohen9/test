'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { clearDraftPayment, getDraftPayment, getOrders, orderNumber, saveCart, saveOrders, sendOrderEmails } from '@/lib/storage';
import { Order } from '@/types';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const PAYPAL_URL = 'https://www.paypal.me/sapircohen9';

export default function Payment(){
  const router=useRouter();
  const [draftId,setDraftId]=useState('');
  const [loading,setLoading]=useState(true);
  const [draft,setDraft]=useState<ReturnType<typeof getDraftPayment>>(null);
  const [paying,setPaying]=useState(false);
  const [opened,setOpened]=useState(false);
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get('draft')||'';setDraftId(id);setTimeout(()=>{const d=getDraftPayment(id);setDraft(d);setLoading(false)},700)},[]);
  function openPayPal(){setOpened(true);window.open(PAYPAL_URL,'_blank','noopener,noreferrer');}
  async function approve(){
    if(!draft)return;
    setPaying(true);
    const id=orderNumber();
    const order:Order={id,customer:draft.form,deliveryType:draft.delivery,items:draft.cart,total:draft.total,status:'שולם',createdAt:new Date().toISOString(),statusHistory:[{status:'שולם',date:new Date().toISOString()}],paymentProvider:'PayPal.me',paymentStatus:'paid'};
    saveOrders([order,...getOrders()]);saveCart([]);clearDraftPayment(draftId);
    await sendOrderEmails(order);
    router.push(`/success?id=${id}`);
  }
  return <><Header/><main className="min-h-[70vh] hero-bg grid place-items-center p-4"><section className="card max-w-2xl w-full p-7 text-center">
    {loading?<><div className="mx-auto mb-5 w-16 h-16 rounded-full border-4 border-blue-100 border-t-orange-500 animate-spin"></div><h1 className="text-3xl font-black text-brand">מכינים מעבר לתשלום PayPal...</h1><p className="text-slate-600 mt-2">אנחנו מכינים עבורך את פרטי ההזמנה לתשלום.</p></>:draft?<><div className="mx-auto w-24 h-20 rounded-3xl bg-[#ffc439] grid place-items-center text-3xl font-black text-[#003087] shadow-lg mb-5">PayPal</div><h1 className="text-3xl font-black text-brand">תשלום באמצעות PayPal</h1><p className="text-slate-600 mt-2">לחיצה על הכפתור תפתח את PayPal.me/sapircohen9. לאחר התשלום חזרו לכאן ולחצו על אישור תשלום.</p><div className="bg-slate-50 rounded-2xl p-4 my-5 text-right"><p><b>לקוח:</b> {draft.form.fullName}</p><p><b>אימייל:</b> {draft.form.email}</p><p><b>סכום לתשלום:</b> {draft.total} ₪</p><p><b>אספקה:</b> {draft.delivery}</p></div><div className="grid sm:grid-cols-2 gap-3"><button className="btn-blue w-full" onClick={openPayPal}>מעבר לתשלום PayPal</button><button className="btn w-full" onClick={approve} disabled={paying || !opened}>{paying?'שומר הזמנה ושולח מיילים...':'אישור לאחר תשלום'}</button></div>{!opened&&<p className="text-xs text-slate-500 mt-3">כדי להמשיך יש לפתוח קודם את PayPal.</p>}<p className="text-xs text-slate-500 mt-4">בפרויקט זה נעשה שימוש בקישור PayPal.me. אימות תשלום אוטומטי מלא דורש PayPal Checkout API/Webhook.</p></>:<><h1 className="text-3xl font-black text-brand">לא נמצאה טיוטת תשלום</h1><p className="text-slate-600 mt-2">חזרו לעגלה והתחילו מחדש.</p></>}
  </section></main><WhatsApp/><AIChat/></>;
}
