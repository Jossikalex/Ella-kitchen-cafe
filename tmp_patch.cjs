const fs = require('fs');

function rw(file, fn) {
  const s = fs.readFileSync(file, 'utf8');
  const n = fn(s);
  if (n !== s) {
    fs.writeFileSync(file, n);
    console.log('patched', file);
  } else {
    console.log('nochange', file);
  }
}

// checkout
rw('src/app/checkout/page.tsx', (s) => {
  s = s.replace(`import {\n  DELIVERY_FEE,\n  ORDER_TYPE_LABELS,\n  PAYMENT_METHOD_HINTS,\n  PAYMENT_METHOD_LABELS,\n  formatCurrency,\n} from "@/lib/utils";`, `import {\n  ORDER_TYPE_LABELS,\n  PAYMENT_METHOD_HINTS,\n  PAYMENT_METHOD_LABELS,\n  formatCurrency,\n} from "@/lib/utils";`);
  s = s.replace(`  {\n    value: "takeaway",\n    title: "Takeaway",\n    description: "Pick it up at the counter.",\n  },\n  {\n    value: "delivery",\n    title: "Delivery",\n    description: "Straight to your door.",\n  },\n];`, `  {\n    value: "takeaway",\n    title: "Takeaway",\n    description: "Pick it up at the counter.",\n  },\n];`);
  s = s.replace(`  const [address, setAddress] = useState("");\n  const [phone, setPhone] = useState("");\n  const [notes, setNotes] = useState("");\n  const [paymentReference, setPaymentReference] = useState("");\n  const [guestName, setGuestName] = useState("");\n  const [guestEmail, setGuestEmail] = useState("");\n  const [user, setUser] = useState<User | null>(null);\n  const [authChecked, setAuthChecked] = useState(false);\n  const [latitude, setLatitude] = useState<number | null>(null);\n  const [longitude, setLongitude] = useState<number | null>(null);\n  const [locating, setLocating] = useState(false);\n  const [locationMessage, setLocationMessage] = useState<string | null>(null);\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState<string | null>(null);`, `  const [phone, setPhone] = useState("");\n  const [notes, setNotes] = useState("");\n  const [paymentReference, setPaymentReference] = useState("");\n  const [guestName, setGuestName] = useState("");\n  const [guestEmail, setGuestEmail] = useState("");\n  const [user, setUser] = useState<User | null>(null);\n  const [authChecked, setAuthChecked] = useState(false);\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState<string | null>(null);`);
  s = s.replace(/  const deliveryFee = orderType === "delivery" \? DELIVERY_FEE : 0;\n  const total = Math\.round\(\(subtotal \+ deliveryFee\) \* 100\) \/ 100;\n\n  function shareLocation\(\) \{[\s\S]*?\n  \}\n/ , `  const total = Math.round(subtotal * 100) / 100;\n`);
  s = s.replace(`    if (orderType === "delivery" && !address.trim()) {\n      setError("Please add a delivery address.");\n      return;\n    }\n\n`, '');
  s = s.replace(`              address: orderType === "delivery" ? address.trim() : null,\n              phone: phone.trim(),\n              notes: notes.trim() || null,\n              payment_reference: paymentReference.trim() || null,\n              latitude: orderType === "delivery" ? latitude : null,\n              longitude: orderType === "delivery" ? longitude : null,`, `              phone: phone.trim(),\n              notes: notes.trim() || null,\n              payment_reference: paymentReference.trim() || null,`);
  s = s.replace(`          address: orderType === "delivery" ? address.trim() : null,\n          phone: phone.trim() || null,\n          notes: notes.trim() || null,\n          payment_method: paymentMethod,\n          payment_status: paymentMethod === "cash" ? "unpaid" : "pending",\n          payment_reference: paymentReference.trim() || null,\n          latitude: orderType === "delivery" ? latitude : null,\n          longitude: orderType === "delivery" ? longitude : null,\n          subtotal,\n          delivery_fee: deliveryFee,\n          total,`, `          phone: phone.trim() || null,\n          notes: notes.trim() || null,\n          payment_method: paymentMethod,\n          payment_status: paymentMethod === "cash" ? "unpaid" : "pending",\n          payment_reference: paymentReference.trim() || null,\n          subtotal,\n          total,`);
  s = s.replace(`          Choose dine-in, takeaway or delivery, then confirm your details. You\n          can order as a guest or sign in for saved addresses and history.`, `          Choose dine-in or takeaway, then confirm your details. You can
          order as a guest or sign in for saved details and history.`);
  s = s.replace(`            <div className="mt-4 grid gap-3 sm:grid-cols-3">`, `            <div className="mt-4 grid gap-3 sm:grid-cols-2">`);
  s = s.replace(`              Choose how you would like to pay. Cash or mobile money is collected\n              at the counter or on delivery.`, `              Choose how you would like to pay. Cash or mobile money is collected\n              at the counter.`);
  s = s.replace(/              \{orderType === "delivery" && \([\s\S]*?                <\/div>\n              \)\}\n\n/,'');
  s = s.replace(`                  {orderType === "delivery" ? (\n                    <span className="text-rose-500">*</span>\n                  ) : (\n                    <span className="text-espresso/35">(optional)</span>\n                  )}`, `                  <span className="text-espresso/35">(optional)</span>`);
  s = s.replace(`            <div className="flex justify-between">\n              <dt className="text-espresso/55">Delivery fee</dt>\n              <dd className="font-medium">\n                {deliveryFee > 0 ? formatCurrency(deliveryFee) : "�?""}\n              </dd>\n            </div>\n`, '');
  s = s.replace(`            {PAYMENT_METHOD_LABELS[paymentMethod]} �?" collected at the counter or\n            on delivery. No card needed now.`, `            {PAYMENT_METHOD_LABELS[paymentMethod]} — collected at the counter. No card needed now.`);
  return s;
});

// orders list
rw('src/app/orders/page.tsx', (s) => {
  s = s.replace(`import {\n  DeliveryStatusBadge,\n  OrderStatusBadge,\n} from "@/components/order-status-badge";`, `import { OrderStatusBadge } from "@/components/order-status-badge";`);
  s = s.replace(`                      {order.order_type === "delivery" && (\n                        <DeliveryStatusBadge status={order.delivery_status} />\n                      )}\n`, '');
  return s;
});

// manager
rw('src/app/manager/page.tsx', (s) => {
  s = s.replace(`import {\n  DeliveryStatusBadge,\n  OrderStatusBadge,\n} from "@/components/order-status-badge";`, `import { OrderStatusBadge } from "@/components/order-status-badge";`);
  s = s.replace(`  { value: "out_for_delivery", label: "Out for delivery" },\n  { value: "delivered", label: "Delivered" },`, `  { value: "completed", label: "Completed" },`);
  s = s.replace(`  "out_for_delivery",\n  "delivered",`, `  "completed",`);
  s = s.replace(`    ["pending", "confirmed", "preparing", "ready", "out_for_delivery"].includes(\n      order.status\n    )`, `    ["pending", "confirmed", "preparing", "ready"].includes(order.status)`);
  s = s.replace(`    {\n      label: "Out for delivery",\n      value: orders.filter((order) => order.status === "out_for_delivery")\n        .length,\n      detail: "With a rider",\n    },`, `    {\n      label: "Completed",\n      value: orders.filter((order) => order.status === "completed").length,\n      detail: "Finished orders",\n    },`);
  s = s.replace(`                      {order.order_type === "delivery" && (\n                        <DeliveryStatusBadge status={order.delivery_status} />\n                      )}\n`, '');
  s = s.replace(/                    \{order\.address && \([\s\S]*?                    \)\}\n/,'');
  return s;
});

// admin orders
rw('src/app/admin/orders/page.tsx', (s) => {
  s = s.replace(`import {\n  DeliveryStatusBadge,\n  OrderStatusBadge,\n} from "@/components/order-status-badge";`, `import { OrderStatusBadge } from "@/components/order-status-badge";`);
  s = s.replace(`  { value: "out_for_delivery", label: "Out for delivery" },\n  { value: "delivered", label: "Delivered" },`, `  { value: "completed", label: "Completed" },`);
  s = s.replace(`            Every order across the cafAc, including dine-in, takeaway and\n            delivery. Open an order to see its full detail.`, `            Every order across the café, including dine-in and takeaway. Open an
            order to see its full detail.`);
  s = s.replace(`                        {order.order_type === "delivery" && (\n                          <DeliveryStatusBadge\n                            status={order.delivery_status}\n                            className="mt-1"\n                          />\n                        )}\n`, '');
  return s;
});

// admin users
rw('src/app/admin/users/page.tsx', (s) => {
  s = s.replace(`  waiter: "bg-sage/15 text-sage",\n  delivery: "bg-sky-100 text-sky-800",\n`, '');
  s = s.replace(`  const [newRole, setNewRole] = useState<Role>("waiter");`, `  const [newRole, setNewRole] = useState<Role>("manager");`);
  s = s.replace(`      setNewRole("waiter");`, `      setNewRole("manager");`);
  s = s.replace(`      waiter: 0,\n      delivery: 0,\n`, '');
  return s;
});

// admin page
rw('src/app/admin/page.tsx', (s) => {
  s = s.replace(`            description: "Assign manager, waiter and rider roles.",`, `            description: "Assign manager and admin roles."`);
  s = s.replace('how the cafAc is doing today.', 'how the café is doing today.');
  return s;
});

// staff page
rw('src/app/staff/page.tsx', (s) => {
  s = s.replace(`              Service, kitchen and delivery in one place.`, `              Service and kitchen in one place.`);
  s = s.replace(`              Sign in to the staff workspace. Managers run the floor and menu,\n              waiters run service, riders handle deliveries.`, `              Sign in to the staff workspace. Managers run the floor and menu.`);
  s = s.replace(`          subtitle="For managers, waiters, delivery riders and administrators."`, `          subtitle="For managers and administrators."`);
  return s;
});

// contact
rw('src/app/contact/page.tsx', (s) => {
  s = s.replace(`    hint: "Daily from 8:00 to 22:00. For an active delivery, your rider's number is on the order page.",`, `    hint: "Daily from 8:00 to 22:00. For an active order, the latest status is on your order page.",`);
  s = s.replace(`          Questions about the menu, a delivery or your account? Call us, email\n          us or drop a note below. For a live order, check{" "}\n          <Link href="/orders" className="font-semibold text-coffee underline-offset-4 hover:underline">\n            My orders\n          </Link>{" "}\n          first — the rider&apos;s details and live status are there.`, `          Questions about the menu or your account? Call us, email us or drop
          a note below. For a live order, check{" "}
          <Link href="/orders" className="font-semibold text-coffee underline-offset-4 hover:underline">
            My orders
          </Link>{" "}
          first — the latest status is there.`);
  s = s.replace(`            Kitchen closes 30 minutes before the café. Last delivery orders are\n            taken 45 minutes before closing.`, `            Kitchen closes 30 minutes before the café. Last orders are taken
            45 minutes before closing.`);
  s = s.replace(`                managers, waiters, riders and admins sign in at{" "}`, `                managers and admins sign in at{" "}`);
  return s;
});

// terms
rw('src/app/terms/page.tsx', (s) => {
  s = s.replace(`      "You must give accurate contact details and, for delivery, a reachable address and drop-off pin. Orders may be refused or cancelled if we cannot reach you.",`, `      "You must give accurate contact details. Orders may be refused or cancelled if we cannot reach you.",`);
  s = s.replace(`  {\n    title: "Delivery",\n    body: [\n      "A rider will contact you on the phone number you provide. Please be available to receive the order and provide access to the drop-off location.",\n      "Risk passes to you when the order is handed over at the address you supplied. If nobody is available, the rider may return the order to the café and the delivery fee is not refundable.",\n    ],\n  },\n`, '');
  s = s.replace(`      "You can pay with cash on delivery or by CBE Birr or Telebirr mobile money. For mobile money, follow the instructions at checkout and enter the payment reference.",`, `      "You can pay with cash or by CBE Birr or Telebirr mobile money. For mobile money, follow the instructions at checkout and enter the payment reference.",`);
  return s;
});

// privacy
rw('src/app/privacy/page.tsx', (s) => {
  s = s.replace(`      "Order details including the dishes you choose, table number or delivery address, notes, and the drop-off pin you share for deliveries.",`, `      "Order details including the dishes you choose, table number, notes, and payment reference.",`);
  s = s.replace(`      "To contact you about your order — for example when a rider is on the way, when something is unavailable, or when an order is cancelled.",`, `      "To contact you about your order — for example when something is unavailable or when an order is cancelled.",`);
  s = s.replace(`      "To keep the café running safely: assigning riders, managing staff roles, reconciling payments and producing sales reports.",`, `      "To keep the café running safely: managing staff roles, reconciling payments and producing sales reports.",`);
  s = s.replace(`      "Café staff see the information needed for their role: waiters and managers see orders, riders see delivery details, and administrators manage accounts and reports.",`, `      "Café staff see the information needed for their role: managers see orders, and administrators manage accounts and reports.",`);
  s = s.replace(`      "We use trusted service providers for hosting, authentication and email delivery. They process data on our instructions.",`, `      "We use trusted service providers for hosting, authentication and email delivery. They process data on our instructions.",`);
  return s;
});

// account
rw('src/app/account/page.tsx', (s) => {
  s = s.replace(`          Your name and phone help the kitchen and rider reach you.`, `          Your name and phone help the café reach you about your order.`);
  return s;
});

// cart
rw('src/app/cart/page.tsx', (s) => {
  s = s.replace(`import { DELIVERY_FEE, formatCurrency } from "@/lib/utils";`, `import { formatCurrency } from "@/lib/utils";`);
  s = s.replace(`                <p className="mt-1 text-xs text-espresso/45">\n                  from {formatCurrency(DELIVERY_FEE)}\n                </p>\n`, '');
  s = s.replace(`              Dine in, takeaway or delivery`, `              Dine in or takeaway`);
  return s;
});

// auth form
rw('src/components/auth-form.tsx', (s) => {
  s = s.replace(`              For managers, waiters, riders and admins.`, `              For managers and admins.`);
  s = s.replace(`            Managers, waiters, riders and admins sign in at{" "}`, `            Managers and admins sign in at{" "}`);
  return s;
});

// API staff
rw('src/app/api/admin/staff/route.ts', (s) => {
  s = s.replace(`const STAFF_ROLES: Role[] = ["admin", "manager", "waiter", "delivery"];`, `const STAFF_ROLES: Role[] = ["admin", "manager"];`);
  return s;
});

// notify route
rw('src/app/api/orders/notify/route.ts', (s) => {
  s = s.replace(`  delivery_status: string;`, '');
  s = s.replace(`    order.status === "out_for_delivery" || order.delivery_status === "on_the_way"\n      ? "Your rider is on the way"\n      : order.status === "ready"`, `    order.status === "ready"`);
  s = s.replace(`  if (order.order_type === "delivery" && order.address) {\n    lines.push(\`Delivery to: \${order.address}\`);\n  }`, '');
  s = s.replace(`      "id, user_id, guest_name, guest_email, phone, status, delivery_status, order_type, total, address, payment_method"`, `      "id, user_id, guest_name, guest_email, phone, status, order_type, total, payment_method"`);
  s = s.replace(`  // is staff-only and riders may only resolve their own deliveries.`, `  // is staff-only.`);
  return s;
});

// reports - minimal safe text cleanup
rw('src/app/admin/reports/page.tsx', (s) => {
  s = s.replace(/delivery/gi, 'takeaway');
  s = s.replace(/rider/gi, 'staff');
  return s;
});

