const fs=require('fs');
let s=fs.readFileSync('src/app/admin/orders/page.tsx','utf8');
s = s.replace(/Every order across the café, including dine-in, takeaway and\s*Open an order to see its full detail\./g, 'Every dine-in and takeaway order across the café. Open an order to see its full detail.');
fs.writeFileSync('src/app/admin/orders/page.tsx',s);
console.log('ok', s.includes('Every dine-in and takeaway order'));
