import { useEffect, useState } from "react";
import { getErrorMessage } from "../services/api";

type Settled<T> = { key: string; data: T | null; error: string };

// Gọi loader mỗi khi key đổi. Kết quả gắn kèm key nên khi key mới chưa về xong thì loading = true.
export function useRemote<T>(key: string, loader: () => Promise<T>) {
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    let stale = false;
    loader().then(
      (data) => !stale && setSettled({ key, data, error: "" }),
      (err) => !stale && setSettled({ key, data: null, error: getErrorMessage(err) })
    );
    return () => {
      stale = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const ready = settled?.key === key;
  return {
    loading: !ready,
    data: ready ? settled.data : null,
    error: ready ? settled.error : "",
  };
}
