import { Link, Outlet } from "react-router-dom";
import SiteBadge from "../shared/components/SiteBadge";
import SiteHeader from "../shared/components/SiteHeader";

export default function SiteALayout() {
  const links = [
    { label: "О Клинике", to: "/site-a/about" },
    { label: "Блум Станислав Александрович", to: "/site-a/bloom" },
    { label: "Новости", to: "/site-a/news" },
    { label: "Протоколы и технологии", to: "/site-a/tech" },
    { label: "Врачи", to: "/site-a/doctors" },
    { label: "Цены", to: "/site-a/prices" },
  ];
  return (
    <div>
      <SiteHeader siteKey="site-a" links={links} />
      {/* Site A header (unique layout) */}
      <header style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Link to="/">← Back</Link>
        <h2 style={{ margin: 0 }}>Site A</h2>
        <SiteBadge label="shared component" />
      </header>

      <nav style={{ marginTop: 12, display: "flex", gap: 12 }}>
        <Link to="/site-a">Home</Link>
        <Link to="/site-a/news">News</Link>
      </nav>

      <hr />
      <Outlet />
      <hr />

      <footer style={{ opacity: 0.7 }}>
        <small>Site A footer (unique)</small>
      </footer>
    </div>
  );
}
