import { useEffect } from "react";
import { useRevalidator } from "react-router";

export const useRevalidateOnVisible = () => {
  const { revalidate } = useRevalidator();

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void revalidate();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [revalidate]);
};
