const fs=require("fs");
function rw(file,fn){let s=fs.readFileSync(file,"utf8"); const n=fn(s); if(n!==s){fs.writeFileSync(file,n); console.log("patched",file);} else console.log("nochange",file);}
rw("src/app/orders/[id]/page.tsx", s=>{
 s=s.replace(`import {\n  DeliveryStatusBadge,\n  OrderStatusBadge,\n} from "@/components/order-status-badge";`,`import { OrderStatusBadge } from "@/components/order-status-badge";`);
 s=s.replace(`  "out_for_delivery",\n  "delivered",`,`  "completed",`);
 s=s.replace(`const DELIVERY_FLOW: OrderStatus[] = [\n  "pending",\n  "confirmed",\n  "preparing",\n  "ready",\n  "out_for_delivery",\n  "delivered",\n];\n`,'');
 s=s.replace(`  const flow = order.order_type === "delivery" ? DELIVERY_FLOW : BASE_FLOW;`,`  const flow = BASE_FLOW;`);
 s=s.replace(/\s+\{order\.order_type === "delivery" && \(\n\s+<DeliveryStatusBadge\n\s+status=\{order\.delivery_status\}\n\s+className="shrink-0"\n\s+\/>\n\s+\)\}\n/,'\n');
 s=s.replace(/\{Number\(order\.delivery_fee\) > 0\n\s+\? formatCurrency\(order\.delivery_fee\)\n\s+: "—"\}/g,'"—"');
 s=s.replace(/Delivery fee/g,'Service');
 return s;
});
rw("src/app/checkout/page.tsx", s=>{
 s=s.replace(/                \{deliveryFee > 0 \? formatCurrency\(deliveryFee\) : "—"\}\n/g,'');
 s=s.replace(/            on delivery\. No card needed now\./g,'            collected at the counter. No card needed now.');
 s=s.replace(/delivery/gi,'order');
 return s;
});
rw("src/app/cart/page.tsx", s=>{
 s=s.replace(/\s+<p className="mt-1 text-xs text-espresso\/45">\n\s+from \{formatCurrency\(DELIVERY_FEE\)\}\n\s+<\/p>\n/,'\n');
 s=s.replace(/Dine in, takeaway or delivery/g,'Dine in or takeaway');
 s=s.replace(/delivery/gi,'order');
 return s;
});
rw("src/app/page.tsx", s=>s.replace(/for dine-in, takeaway or cash-on-delivery — then follow every step/g,'for dine-in or takeaway — then follow every step').replace(/Dine in, take away or order delivery\. Browse the menu freely — no/g,'Dine in or take away. Browse the menu freely — no'));
rw("src/app/staff/page.tsx", s=>s.replace(/Sign in to the staff workspace\. Managers run the floor and menu,\n\s+waiters run service, riders handle deliveries\./g,'Sign in to the staff workspace. Managers run the floor and menu.'));
rw("src/app/contact/page.tsx", s=>s.replace(/Questions about the menu, a delivery or your account\? Call us, email\n\s+us or drop a note below\. For a live order, check[\s\S]*?first — the rider&apos;s details and live status are there\./g,`Questions about the menu or your account? Call us, email us or drop
          a note below. For a live order, check{" "}
          <Link href="/orders" className="font-semibold text-coffee underline-offset-4 hover:underline">
            My orders
          </Link>{" "}
          first — the latest status is there.`).replace(/Kitchen closes 30 minutes before the café\. Last delivery orders are\n\s+taken 45 minutes before closing\./g,'Kitchen closes 30 minutes before the café. Last orders are taken 45 minutes before closing.'));
rw("src/app/terms/page.tsx", s=>s.replace(/A rider will contact you on the phone number you provide\. Please be available to receive the order and provide access to the drop-off location\./g,'').replace(/Risk passes to you when the order is handed over at the address you supplied\. If nobody is available, the rider may return the order to the café and the delivery fee is not refundable\./g,''));
rw("src/app/api/orders/notify/route.ts", s=>{
 s=s.replace(/\n  delivery_status: string;/,'');
 s=s.replace(/order\.status === "out_for_delivery" \|\| order\.delivery_status === "on_the_way"\n\s+\? "Your rider is on the way"\n\s+: /,'');
 s=s.replace(/\s+if \(order\.order_type === "delivery" && order\.address\) \{\n\s+lines\.push\(`Delivery to: \$\{order\.address\}`\);\n\s+\}\n/,'\n');
 s=s.replace(/, delivery_status, order_type, total, address, payment_method/,', order_type, total, payment_method');
 s=s.replace(/  \/\/ is staff-only and riders may only resolve their own deliveries\./,'  // is staff-only.');
 return s;
});
rw("src/app/admin/orders/page.tsx", s=>s.replace(/delivery\. Open an order to see its full detail\./g,'Open an order to see its full detail.'));
rw("src/app/api/admin/staff/route.ts", s=>s); // already patched
