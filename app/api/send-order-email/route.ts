import { NextResponse } from 'next/server';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const MANAGER_EMAIL = process.env.MANAGER_EMAIL || 'cohensapir1@gmail.com';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Shachar Haogen <onboarding@resend.dev>';

type Payload = {
  orderId: string;
  customer: { fullName: string; email: string; phone: string; address: string };
  deliveryType: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  createdAt: string;
};

function orderHtml(p: Payload, manager = false) {
  const rows = p.items.map((i) => `<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb">${i.name}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb">${i.qty}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb">${i.price} ₪</td></tr>`).join('');
  return `<div dir="rtl" style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.7">
    <h1 style="color:#07356b">${manager ? 'התקבלה הזמנה חדשה' : 'תודה על הרכישה בשחר העוגן'}</h1>
    <p><b>מספר הזמנה:</b> ${p.orderId}</p>
    <p><b>סטטוס:</b> שולם</p>
    <p><b>שם:</b> ${p.customer.fullName}</p>
    <p><b>טלפון:</b> ${p.customer.phone}</p>
    <p><b>אימייל:</b> ${p.customer.email}</p>
    <p><b>כתובת:</b> ${p.customer.address}</p>
    <p><b>סוג אספקה:</b> ${p.deliveryType}</p>
    <table style="border-collapse:collapse;width:100%;max-width:680px"><thead><tr style="background:#eef7ff"><th style="padding:8px;text-align:right">מוצר</th><th style="padding:8px;text-align:right">כמות</th><th style="padding:8px;text-align:right">מחיר</th></tr></thead><tbody>${rows}</tbody></table>
    <h2 style="color:#ff6b35">סה״כ: ${p.total} ₪</h2>
    <p>חשבונית/אישור הזמנה זמינים באתר דרך עמוד ההזמנה.</p>
  </div>`;
}

async function sendEmail(to: string, subject: string, html: string) {
  if (!RESEND_API_KEY) return { skipped: true };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM_EMAIL, to, subject, html }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as Payload;
    await sendEmail(payload.customer.email, `אישור הזמנה ${payload.orderId} - שחר העוגן`, orderHtml(payload));
    await sendEmail(MANAGER_EMAIL, `הזמנה חדשה ${payload.orderId} - שחר העוגן`, orderHtml(payload, true));
    return NextResponse.json({ ok: true, emailMode: RESEND_API_KEY ? 'resend' : 'demo-no-key' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: 'failed_to_send_email' }, { status: 500 });
  }
}
