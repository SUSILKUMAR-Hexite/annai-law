"use client";

import { useState, useEffect } from "react";

export function useCmsData<T>(sectionKey: string, initialData: T): T {
  const [data, setData] = useState<T>(initialData);

  useEffect(() => {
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
  }, [sectionKey]);

  return data;
}
