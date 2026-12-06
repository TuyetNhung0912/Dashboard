export type SummaryRange = "7d" | "30d" | "90d";

export interface Summary {
    id: string;
    range: SummaryRange;
    storeId: string;
    from: string;
    to: string;
    revenue: number;
    orders: number;
    aov: number;
    refundRate: number;
    customers: number;
    previous: {
        revenue: number;
        orders: number;
        aov: number;
        refundRate: number;
        customers: number;
    };
    change: {
        revenue: number;
        orders: number;
        aov: number;
        refundRate: number;
        customers: number;
    };
}

export async function getSummary(range: SummaryRange = "30d", storeId: string = "all"): Promise<Summary> {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    if (!baseUrl) {
        throw new Error("API base URL is not defined");
    }
    const response = await fetch(`${baseUrl}/summary/${range}_${storeId}`);
    if (!response.ok) {
        throw new Error("Failed to fetch summary data");
    }
    const data = await response.json();
    return data;
}