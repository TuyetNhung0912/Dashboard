export interface ChannelRevenue {
    id: string;
    range: string;
    storeId: string;
    channel: string;
    orders: number;
    revenue: number;
}

export async function getChannelRevenue(range: string = "30d", storeId: string = "all"): Promise<ChannelRevenue[]> {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    const params = new URLSearchParams({
        range: range,
        storeId: storeId,
    }).toString();  
    if (!baseUrl) { 
        throw new Error("API base URL is not defined");
    }

    const response = await fetch(`${baseUrl}/channelRevenue?${params}`);
     if (!response.ok) {
        throw new Error("Failed to fetch channel revenue data");
    }
    const data: ChannelRevenue[] = await response.json();
    return data;
}
