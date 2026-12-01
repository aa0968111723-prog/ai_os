export function DemoBanner() {
if (import.meta.env.VITE_DEMO_MODE !== "1") return null;
return (
<div
style={{
position: "fixed",
top: 0,
left: 0,
right: 0,
backgroundColor: "#FFEB3B",
color: "#333",
textAlign: "center",
padding: "8px",
fontSize: "14px",
fontWeight: "bold",
zIndex: 99999,
boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
}}
>
這是面試示範版，資料為假資料，不連正式站
</div>
);
}
