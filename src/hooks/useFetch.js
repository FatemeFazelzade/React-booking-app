// hooks/useFetch.js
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
        setData(response.data);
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
