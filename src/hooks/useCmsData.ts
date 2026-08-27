"use client";

import { useState, useEffect } from "react";

export function useCmsData<T>(sectionKey: string, initialData?: T): T {
  const [data, setData] = useState<T>(initialData as T);

  useEffect(() => {
    const fetchData = () => {
      fetch(`/api/cms?section=${sectionKey}&t=${Date.now()}`, {
        cache: "no-store",
      })
        .then((res) => res.json())
        .then((resData) => {
          if (resData.success && resData.data) {
            setData(resData.data);
          }
        })
        .catch(() => {});
    };

    fetchData();
    window.addEventListener("cms-updated", fetchData);
    return () => window.removeEventListener("cms-updated", fetchData);
  }, [sectionKey]);

  return data;
}
