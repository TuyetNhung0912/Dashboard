import { useEffect, useState } from "react";
import { getTopProducts } from "../../../../apis/productApi";
import TopProducts from "./components/TopProducts";

type TopProduct = Awaited<ReturnType<typeof getTopProducts>>[number];

export default function TopProductsWidget() {
  const [products, setProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getTopProducts();
        if (!cancelled) setProducts(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Không tải được sản phẩm");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <TopProducts
      products={products}
      loading={loading}
      error={error}
    />
  );
}