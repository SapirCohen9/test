import { Product } from '@/types';

const img = (q: string) => `https://images.unsplash.com/${q}`;

export const products: Product[] = [
  { id: 'p1', name: 'צבע אקרילי טמבור', description: 'צבע אקרילי איכותי לקירות פנים בגימור נקי וחלק.', price: 0, category: 'צבעים', image: '🎨', imageUrl: img('photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80'), volume: '5 ליטר', recommended: true },
  { id: 'p2', name: 'צבע לקירות לבן 18 ליטר', description: 'דלי צבע לבן לכיסוי רחב של קירות ותקרות.', price: 0, category: 'צבעים', image: '🪣', imageUrl: img('photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80'), volume: '18 ליטר', color: 'לבן' },
  { id: 'p3', name: 'צבע אפור טמבור 20 ליטר', description: 'צבע אפור לכיסוי קירות פנים, מתאים לדוגמת חיפוש בבוט.', price: 0, category: 'צבעים', image: '🪣', imageUrl: img('photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80'), volume: '20 ליטר', color: 'אפור', recommended: true },
  { id: 'p4', name: 'צבע לעץ', description: 'צבע עמיד לשמירה וחידוש רהיטי עץ ומשטחים.', price: 0, category: 'עץ ומתכת', image: '🪵', imageUrl: img('photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80') },
  { id: 'p5', name: 'מברשת צבע', description: 'מברשת נוחה לצביעה מדויקת של פינות וקצוות.', price: 0, category: 'כלים', image: '🖌️', imageUrl: img('photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80'), recommended: true },
  { id: 'p6', name: 'רולר מקצועי', description: 'רולר איכותי לצביעת קירות ותקרות במהירות.', price: 0, category: 'כלים', image: '🧰', imageUrl: img('photo-1564182842519-8a3b2af3e228?auto=format&fit=crop&w=900&q=80') },
  { id: 'p7', name: 'שפכטל', description: 'כלי שפכטל למילוי, תיקון והחלקת קירות.', price: 0, category: 'כלים', image: '🔧', imageUrl: img('photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=80') },
  { id: 'p8', name: 'חומרי ניקוי לצבע', description: 'חומרי ניקוי להסרת לכלוך ושאריות צבע.', price: 0, category: 'ניקוי', image: '🧽', imageUrl: img('photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80') },
  { id: 'p9', name: 'פריימר מקשר', description: 'שכבת בסיס לשיפור היצמדות הצבע לקיר.', price: 0, category: 'פריימרים', image: '⚗️', imageUrl: img('photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80') },
  { id: 'p10', name: 'סט כלי עבודה לצביעה', description: 'סט שימושי לעבודות צבע ושיפוץ קלות.', price: 0, category: 'כלים', image: '🛠️', imageUrl: img('photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80') },
  { id: 'r1', name: 'סרט הדבקה', description: 'לשמירה על קווים נקיים בצביעה.', price: 0, category: 'מומלצים', image: '📏', imageUrl: img('photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=900&q=80'), recommended: true },
  { id: 'r2', name: 'מגש צבע', description: 'מגש נוח לעבודה עם רולר.', price: 0, category: 'מומלצים', image: '🥣', imageUrl: img('photo-1573869909342-8065cda4d2db?auto=format&fit=crop&w=900&q=80'), recommended: true },
  { id: 'r3', name: 'כפפות עבודה', description: 'שמירה על ידיים נקיות ומוגנות.', price: 0, category: 'מומלצים', image: '🧤', imageUrl: img('photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=900&q=80'), recommended: true },
  { id: 'r4', name: 'נייר ליטוש', description: 'הכנת קירות ועץ לפני צביעה.', price: 0, category: 'מומלצים', image: '📄', imageUrl: img('photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80'), recommended: true },
];

export const recommendedProducts = products.filter((p) => p.recommended);
