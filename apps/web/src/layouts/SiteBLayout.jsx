import { Link, Outlet } from "react-router-dom";
import SiteBadge from "../shared/components/SiteBadge";
import SiteHeader from "../shared/components/SiteHeader";

export default function SiteBLayout() {
  const links = [
    { label: "О Клинике", to: "/site-b/about" },
    { label: "Блум Станислав Александрович", to: "/site-b/bloom" },
    { label: "Новости", to: "/site-b/news" },
    { label: "Протоколы и технологии", to: "/site-b/tech" },
    { label: "Врачи", to: "/site-b/doctors" },
    { label: "Цены", to: "/site-b/prices" },
  ];
  return (
    <div style={{ padding: 24 }}>
      <SiteHeader siteKey="site-a" links={links} />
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
