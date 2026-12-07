import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function useFetch(url, initialData = []) {
  const [data, setData] = useState(initialData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setIsLoading(true);

      try {
        const response = await axios.get(url, {
          signal: controller.signal,
        });

        const resData = response.data;

        // اگر خروجی مستقیماً آرایه بود
        if (Array.isArray(resData)) {
          setData(resData);
          // اگر داخل آبجکت با کلید hotels بود (مثل فایل db.json شما)
        } else if (resData && Array.isArray(resData.hotels)) {
          setData(resData.hotels);
        } else {
          setData([]);
        }
      } catch (error) {
        if (error.code !== "ERR_CANCELED") {
          toast.error(error.message || "Failed to fetch data");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [url]);

  return { data, isLoading };
}
