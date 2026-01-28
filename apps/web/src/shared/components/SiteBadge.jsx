export default function SiteBadge({ label }) {
  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: 999,
        border: "1px solid #ddd",
        fontSize: 12,
      }}
    >
      {label}
    </span>
  );
}
