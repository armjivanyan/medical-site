import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";

import SiteALayout from "../layouts/SiteALayout";
import SiteBLayout from "../layouts/SiteBLayout";

import SiteAHome from "../sites/siteA/Home";
import SiteBHome from "../sites/siteB/Home";

import SiteANewsList from "../sites/siteA/NewsList";
import SiteBNewsList from "../sites/siteB/NewsList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* Site A route tree */}
      <Route path="/site-a" element={<SiteALayout />}>
        <Route index element={<SiteAHome />} />
        <Route path="news" element={<SiteANewsList />} />
      </Route>

      {/* Site B route tree */}
      <Route path="/site-b" element={<SiteBLayout />}>
        <Route index element={<SiteBHome />} />
        <Route path="news" element={<SiteBNewsList />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
