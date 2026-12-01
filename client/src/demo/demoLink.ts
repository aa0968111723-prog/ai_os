import { observable } from "@trpc/server/observable";
import type { TRPCLink } from "@trpc/client";
import { demoFixtures } from "./fixtures";
import type { AppRouter } from "../../../server/routers";

/**
 * 攔截所有 tRPC 呼叫，直接回傳記憶體中的假資料
 */
export const demoLink: TRPCLink<AppRouter> = () => {
return ({ op }) =>
observable((observer) => {
// 延遲一點點時間以模擬網路請求
const timer = setTimeout(() => {
try {
if (op.type === "query") {
const data = demoFixtures[op.path];
if (data !== undefined) {
observer.next({ result: { data } });
} else {
// 對未定義的 query 回 null：元件的 data?.x 可選鏈會整段短路；回 [] 會讓 data?.items.filter 炸掉
observer.next({ result: { data: null } });
}
} else if (op.type === "mutation") {
// Mutation 統一回傳成功
observer.next({ result: { data: { ok: true, demo: true, message: "示範模式：未真正儲存" } } });
}
observer.complete();
} catch (err) {
observer.error(err as any);
}
}, 150);
return () => clearTimeout(timer);
});
};
