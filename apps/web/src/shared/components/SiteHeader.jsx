import { Link, NavLink } from "react-router-dom";
import { getBranding } from "../branding/siteBranding";

export default function SiteHeader({
  siteKey,
  links,
  contactLabel = "Связаться",
  contactOnClick,
  contactTo,
}) {
  const branding = getBranding(siteKey);
  const offcanvasId = `site-${siteKey}-menu`;

  const ContactButton = ({minWidth='100px'}) => {

    const style = { background: "#29235C", fontWidth: 800, color: "#fff", width: "20vw", minWidth: minWidth, maxWidth: "200px" };

    if (contactTo) {
      return (
        <Link to={contactTo} className="btn rounded-pill px-3 py-2" style={style}>
          {contactLabel}
        </Link>
      );
    }

    return (
      <button
        type="button"
        className="btn rounded-pill px-3 py-2"
        style={style}
        onClick={contactOnClick}
      >
        {contactLabel}
      </button>
    );
  };

  return (
    <>
      <nav className="navbar navbar-expand-xl bg-white border-bottom py-3">
        <div className="container-fluid px-2">
          {/* Left: logo */}
          <Link
            className="navbar-brand d-flex align-items-center p-0 me-0"
            to={`/${siteKey}`}
          >
            {branding?.logo ? (
              <img
                src={branding.logo}
                alt={branding.name}
                style={{ height: 42, width: "auto", objectFit: "contain" }}
              />
            ) : (
              <span className="fw-bold">{branding?.name ?? siteKey}</span>
            )}
          </Link>

          {/* Mobile right: contact + burger */}
          <div className="d-xl-none d-flex align-items-center gap-2 ms-auto">
            <ContactButton />

            <button
              className="navbar-toggler border-0 p-2"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target={`#${offcanvasId}`}
              aria-controls={offcanvasId}
              aria-label="Open menu"
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>

          {/* Desktop: logo left, nav stretched with space-between, button right */}
          <div className="d-none d-xl-flex align-items-center w-100">
            {/* Nav fills the space between logo and button */}
            <div className="flex-grow-1 mx-4">
              <ul className="navbar-nav d-flex flex-row w-100 justify-content-between align-items-center">
                {links.map((item) => (
                  <li className="nav-item" key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `nav-link p-0 ${isActive ? "fw-semibold" : ""}`
                      }
                      style={{
                        color: "#2B2B2B",
                        fontSize: 16,
                        lineHeight: "20px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Button pinned to the right */}
            <div className="d-flex align-items-center">
              <ContactButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile offcanvas menu (ONLY mobile) */}
      <div
        className="offcanvas offcanvas-end d-xl-none"
        tabIndex="-1"
        id={offcanvasId}
        aria-labelledby={`${offcanvasId}-label`}
      >
        <div className="offcanvas-header">
          <ContactButton minWidth="170px"/>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className="offcanvas-body" style={{background: "#DEDDDB"}}>

          <ul className="navbar-nav">
            {links.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  className="nav-link py-2"
                  style={{ color: "#2B2B2B", fontSize: 24 }}
                  data-bs-dismiss="offcanvas"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
