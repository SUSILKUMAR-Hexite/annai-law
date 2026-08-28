"use client";

import { useState, useEffect } from "react";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

export function useCmsData<T>(sectionKey: string, initialData?: T): T {
  const fallback =
    initialData !== undefined &&
    initialData !== null &&
    (Array.isArray(initialData) ? initialData.length > 0 : Object.keys(initialData as any).length > 0)
      ? initialData
      : ((DEFAULT_CMS_DATA[sectionKey] || initialData) as T);

  const [data, setData] = useState<T>(fallback);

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
