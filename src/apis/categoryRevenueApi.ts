export interface CategoryRevenue {
    id: string;
    range: string;
    storeId: string;
    categoryId: number;
    revenue: number;
    category: {
        id: number;
        name: string;
        color: string;
    };
}

export async function getCategoryRevenue(range: string = "30d", storeId: string = "all"): Promise<CategoryRevenue[]> {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    const params = new URLSearchParams({
        range: range,
        storeId: storeId,
        _expand: "category",
    }).toString();
    if (!baseUrl) {
        throw new Error("API base URL is not defined");
    }
    const response = await fetch(`${baseUrl}/categoryRevenue?${params}`);
    if (!response.ok) {
        throw new Error("Failed to fetch category revenue data");
    }
    const data: CategoryRevenue[] = await response.json();
    return data;
}