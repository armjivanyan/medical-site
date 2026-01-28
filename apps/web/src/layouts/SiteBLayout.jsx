import { Link, Outlet } from "react-router-dom";
import SiteBadge from "../shared/components/SiteBadge";

export default function SiteBLayout() {
  return (
    <div style={{ padding: 24 }}>
      {/* Site B header (different layout) */}
      <header style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link to="/">← Back</Link>
          <h2 style={{ margin: 0 }}>Site B</h2>
          <SiteBadge label="shared component" />
        </div>
        <div style={{ opacity: 0.7 }}>This layout is intentionally different.</div>
      </header>

      <nav style={{ marginTop: 12, display: "flex", gap: 12 }}>
        <Link to="/site-b">Home</Link>
        <Link to="/site-b/news">News</Link>
      </nav>

      <hr />
      <Outlet />
      <hr />

      <footer style={{ opacity: 0.7 }}>
        <small>Site B footer (unique)</small>
      </footer>
    </div>
  );
}
