import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const usePageMeta = (title: string, description: string) => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = `${title} | Ronica Merchants Limited`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://ronicamerchants.com${pathname === "/" ? "/" : pathname}`);
  }, [title, description, pathname]);
};
