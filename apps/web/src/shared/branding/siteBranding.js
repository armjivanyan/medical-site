export const SITE_BRANDING = {
  "site-a": {
    name: "Site A",
    logo: "/brands/site-a/logo.svg",
  },
  "site-b": {
    name: "Site B",
    logo: "/brands/site-b/logo.svg",
  },
};

export function getBranding(siteKey) {
  return SITE_BRANDING[siteKey] ?? null;
}
