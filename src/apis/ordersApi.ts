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
export async function getOrders(page = 1): Promise<GetOrdersResult> {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!baseUrl) {
        throw new Error("API base URL is not defined");
    }
    const params = new URLSearchParams({
        _page: String(page),
        _limit: "8",
        _sort: "createdAt",
        _order: "desc",
    });
    params.append("_expand", "customer");
    params.append("_expand", "store");
    const response = await fetch(`${baseUrl}/orders/?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch orders");
    }
    return {
        orders: await response.json(),
        totalCount: Number(response.headers.get("X-Total-Count") ?? 0),
    }
}