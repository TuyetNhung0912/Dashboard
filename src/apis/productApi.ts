const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface Category {
    id: number;
    name: string;
    color: string;
}

// Kiểu dữ liệu sản phẩm được API trả về
export interface ProductStat {
    id: string;
    range: string;
    storeId: string;
    productId: number;
    unitsSold: number;
    revenue: number;
    product: {
        id: number;
        sku: string;
        name: string;
        categoryId: number;
        price: number;
        stock: number;
        active: boolean;
    };
}

export async function getTopProducts() {
    const productsStatsUrl = new URL(`${API_BASE_URL}/productStats`);

    productsStatsUrl.search = new URLSearchParams({
        range: "30d",
        storeId: "all",
        _sort: "revenue",
        _order: "desc",
        _limit: "5",
        _expand: "product",
    }).toString();

    // Gọi đồng thời hai API
    const [productsStatsResponse, categoriesResponse] = await Promise.all([
        fetch(productsStatsUrl),
        fetch(`${API_BASE_URL}/categories`),
    ]);

    if (!productsStatsResponse.ok || !categoriesResponse.ok) {
        throw new Error("Không thể tải dữ liệu sản phẩm");
    }

    // Chuyển đổi dữ liệu JSON 
    const productsStats: ProductStat[] = await productsStatsResponse.json();
    const categories: Category[] = await categoriesResponse.json();

    // Kết hợp thông tin sản phẩm và danh mục
    return productsStats.map((item) => {
        const category = categories.find(
            (cat) => cat.id === item.product.categoryId
        );
        return {
            id: item.id,
            rank: productsStats.indexOf(item) + 1,
            name: item.product.name,
            category: category?.name ?? "Không xác định",
            units: item.unitsSold,
            revenue: item.revenue,

        };
    });
}