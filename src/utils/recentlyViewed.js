import { useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import client from "../lib/ApiClient";

const key = "velvet-recently-viewed";
const changed = "velvet-recently-viewed-changed";

function readIds() {
    try {
        const stored = JSON.parse(window.localStorage.getItem(key) || "[]");
        return Array.isArray(stored) ? [...new Set(stored.map(String).filter((id) => /^[1-9]\d*$/.test(id)))].slice(0, 16) : [];
    } catch { return []; }
}

export function rememberProduct(id) {
    if (!/^[1-9]\d*$/.test(String(id))) return;
    const ids = [String(id), ...readIds().filter((item) => item !== String(id))].slice(0, 16);
    try {
        window.localStorage.setItem(key, JSON.stringify(ids));
        window.dispatchEvent(new Event(changed));
    } catch { /* Browsing still works when storage is unavailable. */ }
}

function subscribe(callback) {
    window.addEventListener("storage", callback);
    window.addEventListener(changed, callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(changed, callback);
    };
}

export function useRecentlyViewed() {
    const ids = useSyncExternalStore(subscribe, () => readIds().join(","), () => "");
    return useQuery({
        queryKey: ["recentlyViewed", ids],
        enabled: Boolean(ids),
        queryFn: async () => (await client.get("recently-viewed/", { params: { ids } })).data,
        staleTime: 60_000,
    });
}
