/**
 * 攔截前端直接使用 fetch 呼叫後端 API 的情況
 */
if (import.meta.env.VITE_DEMO_MODE === "1") {
const originalFetch = window.fetch;

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
const url = typeof input === "string" ? input : input instanceof Request ? input.url : input.toString();

// 若不屬於 /api/ 則放行（例如載入本地靜態資源）
if (!url.includes("/api/")) {
return originalFetch(input, init);
}

// 模擬網路延遲
await new Promise((r) => setTimeout(r, 200));

// 永遠回傳成功狀態與空/示範資料
return new Response(JSON.stringify({ ok: true, demo: true }), {
status: 200,
headers: { "Content-Type": "application/json" },
});
};

}

export {};
