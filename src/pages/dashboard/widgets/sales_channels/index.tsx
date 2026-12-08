import { useEffect, useState } from "react";
import {
  getChannelRevenue,
  type ChannelRevenue,
} from "../../../../apis/channelRevenueApi";
import ChannelsChart from "./components/ChannelsChart";

export default function SalesChannelsWidget() {
  const [channels, setChannels] = useState<ChannelRevenue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getChannelRevenue("30d", "all");
        if (!cancelled) setChannels(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Không tải được dữ liệu kênh bán");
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
    <ChannelsChart
      channels={channels}
      loading={loading}
      error={error}
    />
  );
}