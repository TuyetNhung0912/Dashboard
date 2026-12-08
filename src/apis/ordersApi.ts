export interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    tier: string;
    homeStoreId: string;
    createdAt: string;
}
export interface Order {
    id: number;
    code: string;
    customerId: number;
    storeId: string;
    channel: string;
    paymentMethod: string;
    status: string;
    itemsCount: number;
    subtotal: number;
    discount: number;
    tax: number;
    total: number;
    createdAt: string;
    customer?: {
        id: number;
        name: string;
    };
    store?: {
        id: string;
        name: string;
    };
}
type GetOrdersResult = {
    orders: Order[];
    totalCount: number;
};
export async function getOrders(page = 1, search = "", statuses: string[] = []): Promise<GetOrdersResult> {
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    if (!baseUrl) throw new Error("API base URL is not defined");

    const query = search.trim().toLowerCase();
    const params = new URLSearchParams({
        _sort: "createdAt",
        _order: "desc",
    });

    statuses
        .filter((status) => status !== "all")
        .forEach((status) => params.append("status", status));

    // Chỉ phân trang phía API khi không tìm kiếm.
    if (!query) {
        params.set("_page", String(page));
        params.set("_limit", "8");
    }

    params.append("_expand", "store");

    const [ordersResponse, customersResponse] = await Promise.all([
        fetch(`${baseUrl}/orders?${params}`),
        fetch(`${baseUrl}/customers`),
    ]);

    if (!ordersResponse.ok || !customersResponse.ok) {
        throw new Error("Failed to fetch orders or customers");
    }

    const orders: Order[] = await ordersResponse.json();
    const customers: Customer[] = await customersResponse.json();
    const customersById = new Map(customers.map((customer) => [customer.id, customer]));

    const matchedOrders = query
        ? orders.filter((order) => {
            const customer =
                order.customerId == null
                    ? undefined
                    : customersById.get(order.customerId);

            return (
                order.code.toLowerCase().includes(query) ||
                customer?.name.toLowerCase().includes(query) ||
                customer?.email.toLowerCase().includes(query)
            );
        })
        : orders;

    const totalCount = query
        ? matchedOrders.length
        : Number(ordersResponse.headers.get("X-Total-Count") ?? 0);

    const pageOrders = query
        ? matchedOrders.slice((page - 1) * 8, page * 8)
        : matchedOrders;

    return {
        orders: pageOrders.map((order) => ({
            ...order,
            customer:
                order.customerId == null
                    ? undefined
                    : customersById.get(order.customerId),
        })),
        totalCount,
    };
}