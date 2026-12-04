# Order & Revenue Dashboard — Mock API cho intern

Bài tập: code lại 1 trang dashboard theo design, toàn bộ dữ liệu lấy qua REST API.
Domain: chuỗi 5 cửa hàng cà phê/bán lẻ ở Mỹ (USD), dữ liệu 90 ngày **05/09/2026 → 03/12/2026** (ngày cố định, không chạy theo đồng hồ).

## 1. Chạy server

```bash
npm install
npm start            # có auth + delay 400ms  → http://localhost:4000/api/v1
npm run start:noauth # bỏ auth (tuần đầu)
npm run start:fast   # bỏ auth + bỏ delay
npm run reset        # khôi phục db.json gốc sau khi đã PATCH/POST lung tung
```

Server: `json-server@0.17.4` (giữ đúng version này — v1 đổi cú pháp query).
`db.seed.json` là bản gốc, `db.json` là bản đang chạy (bị ghi khi PATCH/POST).

## 2. Auth

```http
POST /api/v1/auth/login
Content-Type: application/json

{ "email": "intern@example.com", "password": "123456" }
```
→ `200 { accessToken: "intern-token", tokenType: "Bearer", expiresIn: 3600, user: {...} }`
→ sai thông tin: `401 { error: "INVALID_CREDENTIALS" }`

Mọi request khác cần header `Authorization: Bearer intern-token`, thiếu → `401 { error: "UNAUTHORIZED" }`.

## 3. Resources

| Resource | Bản ghi | Ghi chú |
|---|---|---|
| `/stores` | 5 | id dạng `st01`…`st05` |
| `/categories` | 6 | có `color` gợi ý cho chart |
| `/products` | 28 | `categoryId`, `price`, `stock`, `active` |
| `/customers` | 400 | `tier`: bronze/silver/gold |
| `/orders` | 2,659 | mặc định mới nhất trước |
| `/orderItems` | ~5,100 | `orderId`, `productId`, `quantity`, `unitPrice`, `lineTotal` |
| `/summary` | 18 | KPI tính sẵn, **id = `{range}_{storeId}`** |
| `/revenueDaily` | 540 | 90 ngày × (all + 5 store) |
| `/categoryRevenue` | 108 | theo range × store × category |
| `/productStats` | ~480 | theo range × store × product |
| `/channelRevenue` | 54 | theo range × store × channel |
| `/me` | object | user hiện tại |

`range` ∈ `7d | 30d | 90d` (tính ngược từ 03/12/2026). `storeId` ∈ `all | st01..st05`.
Các resource báo cáo (`summary`, `revenueDaily`, `categoryRevenue`, `productStats`, `channelRevenue`, `me`) **chỉ GET** — ghi sẽ nhận `405`.

### Order
```json
{
  "id": 3417, "code": "ORD-261203-03417", "customerId": 266, "storeId": "st01",
  "channel": "in_store", "paymentMethod": "apple_pay", "status": "completed",
  "itemsCount": 5, "subtotal": 73.15, "discount": 0, "tax": 6.03, "total": 79.18,
  "createdAt": "2026-12-03T18:17:47Z"
}
```
- `status`: `completed | pending | refunded | cancelled`
- `channel`: `in_store | online | mobile_app`
- `paymentMethod`: `card | apple_pay | cash | gift_card`
- `customerId` có thể `null` (khách vãng lai → hiển thị "Guest")
- `createdAt` là UTC

### Summary (`GET /summary/30d_all`)
```json
{
  "id": "30d_all", "range": "30d", "storeId": "all", "from": "2026-11-04", "to": "2026-12-03",
  "revenue": 17571.89, "orders": 839, "aov": 20.94, "refundRate": 0.0632, "customers": 325,
  "previous": { "revenue": 14322.11, "orders": 754, "aov": 18.99, "refundRate": 0.0701, "customers": 313 },
  "change":   { "revenue": 0.2269, "orders": 0.1127, "aov": 0.1027, "refundRate": -0.0984, "customers": 0.0383 }
}
```
Định nghĩa: `revenue` = tổng `total` của đơn **completed**; `orders` = số đơn completed; `aov = revenue / orders`;
`refundRate` = số đơn refunded / tổng số đơn trong kỳ (mọi status). `change` = (hiện tại − kỳ trước) / kỳ trước.
`categoryRevenue` và `productStats` cộng theo `lineTotal` (trước giảm giá & thuế) nên tổng **không bằng** `summary.revenue` — đây là cố ý, intern phải ghi chú trên UI.

## 4. Cú pháp query (json-server 0.17)

| Mục đích | Ví dụ |
|---|---|
| Lọc bằng | `?status=completed&storeId=st01` |
| Nhiều giá trị | `?status=pending&status=refunded` |
| So sánh | `?total_gte=50&createdAt_gte=2026-11-01` |
| Tìm full-text | `?q=Nguyen` |
| Sắp xếp | `?_sort=createdAt&_order=desc` |
| Phân trang | `?_page=2&_limit=10` → header `X-Total-Count`, `Link` |
| Giới hạn | `?_limit=5` |
| Join cha | `?_expand=customer&_expand=store` (dùng `customerId`, `storeId`) |
| Join con | `/orders/3417?_embed=orderItems` |
| Giả lập lỗi | thêm `_chaos=1` → 30% trả `500` |

## 5. Map widget ↔ API (khớp với design)

| Widget | Request |
|---|---|
| Dropdown cửa hàng | `GET /stores` |
| User ở sidebar | `GET /me` |
| 4 thẻ KPI | `GET /summary/{range}_{storeId}` |
| Line chart doanh thu | `GET /revenueDaily?storeId={storeId}&date_gte={from}&_sort=date` |
| Bar danh mục | `GET /categoryRevenue?range={range}&storeId={storeId}&_expand=category` |
| Kênh bán | `GET /channelRevenue?range={range}&storeId={storeId}` |
| Top 5 sản phẩm | `GET /productStats?range=…&storeId=…&_sort=revenue&_order=desc&_limit=5&_expand=product` |
| Bảng đơn hàng | `GET /orders?_page=&_limit=8&_sort=createdAt&_order=desc&_expand=customer&_expand=store[&status=][&storeId=][&q=]` |
| Drawer chi tiết | `GET /orders/:id?_expand=customer&_expand=store&_embed=orderItems` rồi `GET /products?id=..&id=..` |
| Nút Hoàn tiền | `PATCH /orders/:id` body `{"status":"refunded"}` |

Lưu ý: bảng đơn hàng khi chọn store ≠ all thì thêm `storeId=`; `from` lấy từ `summary.from`.

## 6. Đề bài theo level

**Level 1 — Fetch cơ bản (no auth: `npm run start:noauth`)**
- [ ] Dựng layout tĩnh theo design (sidebar, header, grid responsive xuống mobile).
- [ ] Gọi `/summary/30d_all` → 4 thẻ KPI; format tiền `$17,571.89`, % 1 chữ số thập phân.
- [ ] Badge tăng/giảm: refundRate giảm là **tốt** (xanh), các chỉ số khác tăng là tốt.
- [ ] Top 5 sản phẩm, kênh bán.

**Level 2 — Filter, state & chart**
- [ ] Segmented 7d/30d/90d + dropdown store: đổi là gọi lại toàn bộ widget.
- [ ] Line chart doanh thu (lib tuỳ chọn: Recharts / Chart.js / ECharts) + tooltip theo ngày.
- [ ] Bảng đơn: phân trang từ header `X-Total-Count`, filter status, search **debounce 300ms**.
- [ ] Giữ filter trên URL (`?range=30d&store=st01&page=2`) → F5 không mất.

**Level 3 — Thực chiến**
- [ ] Login → lưu token → API client chung gắn header; 401 → về trang login.
- [ ] Mỗi widget có loading skeleton / empty / error + nút Thử lại riêng (test bằng `_chaos=1`).
- [ ] Huỷ request cũ khi đổi filter nhanh (AbortController) — tránh race condition.
- [ ] Drawer chi tiết đơn (2 request nối tiếp), nút Hoàn tiền → PATCH → cập nhật bảng không reload trang.
- [ ] Bonus: cache theo key (`range+store`) — React Query/SWR hoặc tự viết.

**Tiêu chí review:** đúng số liệu (so với mục 3), code tách layer `api/` – `hooks|services/` – `components/`, không hard-code URL (dùng env), type rõ ràng cho response.

## 7. Kiểm tra nhanh

```bash
TOKEN=intern-token
curl -H "Authorization: Bearer $TOKEN" http://localhost:4000/api/v1/summary/30d_all
curl -i -H "Authorization: Bearer $TOKEN" "http://localhost:4000/api/v1/orders?_page=1&_limit=8" | grep X-Total-Count   # 2659
```

Dữ liệu sinh bằng `gen_db.py` (seed cố định) — chạy lại `python3 gen_db.py db.seed.json` ra đúng bộ số này.
