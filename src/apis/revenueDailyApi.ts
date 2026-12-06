import { SummaryRange } from "./summaryApi";

export interface RevenueDaily {
    id: string;
    date: string;
    storeId: string;
    revenue: number;
    orders: number;
}

export async function getRevenueDaily(storeId: string, from: string): Promise<RevenueDaily[]> {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    if (!baseUrl) {
        throw new Error("API base URL is not defined");
    }
    const params = new URLSearchParams({
        storeId: storeId,
        date_gte: from,
        _sort: "date"
    }).toString();
    const response = await fetch(`${baseUrl}/revenueDaily/?${params}`);
    if (!response.ok) {
        throw new Error("Failed to fetch revenue daily data");
    }
    const data: RevenueDaily[] = await response.json();
    return data;
}