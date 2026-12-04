"""Generate deterministic mock data for the intern dashboard exercise (json-server 0.17)."""
import json, random, sys
from datetime import datetime, timedelta, timezone
from collections import defaultdict

random.seed(20261204)
OUT = sys.argv[1]
END = datetime(2026, 12, 3, 23, 59, tzinfo=timezone.utc)   # last day with data
DAYS = 120                                                  # 90d range + previous-period comparison needs more
START = (END - timedelta(days=DAYS - 1)).replace(hour=0, minute=0)

stores = [
    {"id": "st01", "name": "Downtown LA", "city": "Los Angeles", "state": "CA"},
    {"id": "st02", "name": "Brooklyn Heights", "city": "New York", "state": "NY"},
    {"id": "st03", "name": "River North", "city": "Chicago", "state": "IL"},
    {"id": "st04", "name": "South Congress", "city": "Austin", "state": "TX"},
    {"id": "st05", "name": "Capitol Hill", "city": "Seattle", "state": "WA"},
]
store_weight = {"st01": 1.3, "st02": 1.2, "st03": 1.0, "st04": 0.8, "st05": 0.7}

categories = [
    {"id": 1, "name": "Coffee & Tea", "color": "#2563eb"},
    {"id": 2, "name": "Bakery", "color": "#16a34a"},
    {"id": 3, "name": "Snacks", "color": "#d97706"},
    {"id": 4, "name": "Merchandise", "color": "#9333ea"},
    {"id": 5, "name": "Grocery", "color": "#0891b2"},
    {"id": 6, "name": "Gift Cards", "color": "#db2777"},
]
product_names = {
    1: [("Cold Brew 16oz", 4.95), ("Oat Latte", 5.75), ("Matcha Latte", 6.25), ("Drip Coffee 12oz", 2.95), ("Chai Tea Latte", 5.45), ("Espresso Double", 3.25)],
    2: [("Butter Croissant", 3.95), ("Blueberry Muffin", 3.75), ("Cinnamon Roll", 4.50), ("Banana Bread", 3.95), ("Everything Bagel", 2.95)],
    3: [("Trail Mix", 5.95), ("Kettle Chips", 2.49), ("Protein Bar", 3.49), ("Dark Chocolate Bar", 4.25), ("Almond Cookies", 4.95)],
    4: [("Ceramic Mug", 18.00), ("Tote Bag", 24.00), ("Travel Tumbler", 29.95), ("Logo Hoodie", 54.00)],
    5: [("Whole Bean 1lb", 16.95), ("Ground Coffee 12oz", 13.95), ("Oat Milk 1L", 4.99), ("Honey Jar", 9.95), ("Granola 16oz", 8.95)],
    6: [("Gift Card $25", 25.00), ("Gift Card $50", 50.00), ("Gift Card $100", 100.00)],
}
cat_popularity = {1: 10, 2: 6, 3: 4, 4: 1.2, 5: 2, 6: 0.6}
products, pid = [], 1
for cid, items in product_names.items():
    for name, price in items:
        products.append({"id": pid, "sku": f"SKU-{cid}{pid:03d}", "name": name, "categoryId": cid,
                         "price": price, "stock": random.randint(0, 240), "active": random.random() > 0.05})
        pid += 1

first = ["Emma", "Liam", "Olivia", "Noah", "Ava", "Ethan", "Sophia", "Mason", "Isabella", "Lucas", "Mia", "Logan",
         "Harper", "James", "Amelia", "Elijah", "Evelyn", "Aiden", "Abigail", "Jackson", "Chloe", "Daniel", "Grace", "Henry"]
last = ["Nguyen", "Smith", "Johnson", "Garcia", "Brown", "Lee", "Martinez", "Davis", "Tran", "Wilson", "Lopez", "Kim",
        "Anderson", "Thomas", "Patel", "Clark", "Lewis", "Walker", "Young", "Hall"]
tiers = ["bronze"] * 6 + ["silver"] * 3 + ["gold"]
customers = []
for i in range(1, 401):
    f, l = random.choice(first), random.choice(last)
    customers.append({"id": i, "name": f"{f} {l}", "email": f"{f.lower()}.{l.lower()}{i}@example.com",
                      "phone": f"+1-555-{random.randint(100,999)}-{random.randint(1000,9999)}",
                      "tier": random.choice(tiers), "homeStoreId": random.choice(stores)["id"],
                      "createdAt": (START - timedelta(days=random.randint(10, 600))).strftime("%Y-%m-%dT%H:%M:%SZ")})

channels = [("in_store", 0.55), ("online", 0.25), ("mobile_app", 0.20)]
payments = [("card", 0.62), ("apple_pay", 0.18), ("cash", 0.12), ("gift_card", 0.08)]
def pick(pairs):
    r, acc = random.random(), 0
    for v, w in pairs:
        acc += w
        if r <= acc:
            return v
    return pairs[-1][0]

def status_for(created):
    age = (END - created).days
    if age <= 1 and random.random() < 0.35:
        return "pending"
    r = random.random()
    if r < 0.86: return "completed"
    if r < 0.93: return "refunded"
    return "cancelled"

orders, order_items, oid, iid = [], [], 1, 1
for d in range(DAYS):
    day = START + timedelta(days=d)
    growth = 1 + d / DAYS * 0.25                       # slow upward trend
    weekend = 1.25 if day.weekday() >= 5 else 1.0
    holiday = 1.6 if (day.month == 11 and 26 <= day.day <= 30) else 1.0   # Thanksgiving / Black Friday bump
    for s in stores:
        n = max(0, int(random.gauss(5.0 * store_weight[s["id"]] * growth * weekend * holiday, 1.6)))
        for _ in range(n):
            created = day + timedelta(hours=random.randint(7, 20), minutes=random.randint(0, 59), seconds=random.randint(0, 59))
            channel = pick(channels)
            k = random.choices([1, 2, 3, 4], weights=[40, 35, 18, 7])[0]
            cids = random.choices(list(cat_popularity), weights=list(cat_popularity.values()), k=k)
            subtotal, items = 0.0, []
            for cid in cids:
                p = random.choice([p for p in products if p["categoryId"] == cid])
                qty = random.choices([1, 2, 3], weights=[75, 20, 5])[0]
                line = round(p["price"] * qty, 2)
                subtotal += line
                items.append({"id": iid, "orderId": oid, "productId": p["id"], "quantity": qty,
                              "unitPrice": p["price"], "lineTotal": line})
                iid += 1
            subtotal = round(subtotal, 2)
            discount = round(subtotal * random.choice([0, 0, 0, 0.1, 0.15]), 2)
            tax = round((subtotal - discount) * 0.0825, 2)
            total = round(subtotal - discount + tax, 2)
            cust = random.choice(customers) if random.random() < 0.8 else None
            orders.append({
                "id": oid, "code": f"ORD-{created:%y%m%d}-{oid:05d}", "customerId": cust["id"] if cust else None,
                "storeId": s["id"], "channel": channel, "paymentMethod": pick(payments),
                "status": status_for(created), "itemsCount": sum(i["quantity"] for i in items),
                "subtotal": subtotal, "discount": discount, "tax": tax, "total": total,
                "createdAt": created.strftime("%Y-%m-%dT%H:%M:%SZ"),
            })
            order_items.extend(items)
            oid += 1

orders.sort(key=lambda o: o["createdAt"])
# re-number so id order == time order (codes keep their original ids, that's fine for display) -> rebuild mapping
idmap = {o["id"]: n for n, o in enumerate(orders, 1)}
for o in orders:
    o["id"] = idmap[o["id"]]
    o["code"] = o["code"][:-5] + f"{o['id']:05d}"
for it in order_items:
    it["orderId"] = idmap[it["orderId"]]
order_items.sort(key=lambda i: (i["orderId"], i["id"]))
for n, it in enumerate(order_items, 1):
    it["id"] = n

# ---------- pre-aggregated stats (what a BE report API would return) ----------
def day_of(o): return o["createdAt"][:10]
end_date = END.date()
def in_window(o, days, offset=0):
    d = datetime.strptime(day_of(o), "%Y-%m-%d").date()
    hi = end_date - timedelta(days=offset)
    lo = hi - timedelta(days=days - 1)
    return lo <= d <= hi

RANGES = {"7d": 7, "30d": 30, "90d": 90}
STORE_KEYS = ["all"] + [s["id"] for s in stores]
prod_by_id = {p["id"]: p for p in products}
items_by_order = defaultdict(list)
for it in order_items:
    items_by_order[it["orderId"]].append(it)

def kpis(os_):
    done = [o for o in os_ if o["status"] == "completed"]
    rev = round(sum(o["total"] for o in done), 2)
    refunded = sum(1 for o in os_ if o["status"] == "refunded")
    return {"revenue": rev, "orders": len(done), "aov": round(rev / len(done), 2) if done else 0,
            "refundRate": round(refunded / len(os_), 4) if os_ else 0,
            "customers": len({o["customerId"] for o in done if o["customerId"]})}

def pct(cur, prev): return round((cur - prev) / prev, 4) if prev else None

summary, category_revenue, product_stats, channel_revenue = [], [], [], []
for rk, days in RANGES.items():
    for sk in STORE_KEYS:
        scope = [o for o in orders if sk == "all" or o["storeId"] == sk]
        cur = [o for o in scope if in_window(o, days)]
        prev = [o for o in scope if in_window(o, days, offset=days)]
        kc, kp = kpis(cur), kpis(prev)
        summary.append({"id": f"{rk}_{sk}", "range": rk, "storeId": sk,
                        "from": str(end_date - timedelta(days=days - 1)), "to": str(end_date),
                        **kc, "previous": kp,
                        "change": {k: pct(kc[k], kp[k]) for k in ["revenue", "orders", "aov", "refundRate", "customers"]}})
        done = [o for o in cur if o["status"] == "completed"]
        # category + product breakdown uses line totals (pre-tax, pre-discount) -> documented in README
        cat_rev, prod = defaultdict(float), defaultdict(lambda: [0, 0.0])
        for o in done:
            for it in items_by_order[o["id"]]:
                p = prod_by_id[it["productId"]]
                cat_rev[p["categoryId"]] += it["lineTotal"]
                prod[p["id"]][0] += it["quantity"]
                prod[p["id"]][1] += it["lineTotal"]
        for c in categories:
            category_revenue.append({"id": f"{rk}_{sk}_{c['id']}", "range": rk, "storeId": sk,
                                     "categoryId": c["id"], "revenue": round(cat_rev[c["id"]], 2)})
        for p_id, (u, r) in prod.items():
            product_stats.append({"id": f"{rk}_{sk}_{p_id}", "range": rk, "storeId": sk, "productId": p_id,
                                  "unitsSold": u, "revenue": round(r, 2)})
        ch = defaultdict(lambda: [0, 0.0])
        for o in done:
            ch[o["channel"]][0] += 1
            ch[o["channel"]][1] += o["total"]
        for c, _ in channels:
            channel_revenue.append({"id": f"{rk}_{sk}_{c}", "range": rk, "storeId": sk, "channel": c,
                                    "orders": ch[c][0], "revenue": round(ch[c][1], 2)})

revenue_daily = []
for d in range(90):
    date = str(end_date - timedelta(days=89 - d))
    for sk in STORE_KEYS:
        day_orders = [o for o in orders if day_of(o) == date and (sk == "all" or o["storeId"] == sk)]
        done = [o for o in day_orders if o["status"] == "completed"]
        revenue_daily.append({"id": f"{date}_{sk}", "date": date, "storeId": sk,
                              "revenue": round(sum(o["total"] for o in done), 2), "orders": len(done)})

# only keep last 90 days of raw orders exposed (older ones were only for previous-period comparison)
cut = str(end_date - timedelta(days=89))
kept = [o for o in orders if day_of(o) >= cut]
kept_ids = {o["id"] for o in kept}
db = {
    "stores": stores, "categories": categories, "products": products, "customers": customers,
    "orders": list(reversed(kept)),  # newest first by default
    "orderItems": [i for i in order_items if i["orderId"] in kept_ids],
    "summary": summary, "revenueDaily": revenue_daily, "categoryRevenue": category_revenue,
    "productStats": product_stats, "channelRevenue": channel_revenue,
    "me": {"id": 1, "name": "Intern Demo", "email": "intern@example.com", "role": "analyst"},
}
with open(OUT, "w") as f:
    json.dump(db, f, indent=2)
for k, v in db.items():
    print(k, len(v) if isinstance(v, list) else "object")
s = next(x for x in summary if x["id"] == "30d_all")
print(json.dumps(s, indent=1))
