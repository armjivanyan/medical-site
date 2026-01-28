import { getBranding } from "../branding/siteBranding";
import { Link } from "react-router-dom";

const brandingA = getBranding("site-a");
const brandingB = getBranding("site-b");
function ImgPlaceholder({ height = 220, label = "IMG" }) {
  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light border rounded-4 w-100"
      style={{ height }}
    >
      <span className="text-secondary fw-semibold">{label}</span>
    </div>
  );
}

function ArrowPill({isWhite=true}) {
  return (
    <span
      className="d-inline-flex align-items-center justify-content-center rounded-circle"
      style={{ width: 28, height: 28, fontSize: 24 }}
      aria-hidden="true"
    >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.3443 6.39258H16.0011C16.5534 6.39258 17.0011 6.84029 17.0011 7.39258V12.0494M16.294 7.09969L6.39453 16.9992" stroke={isWhite ? "white" : "black"} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    </span>
  );
}

export default function ClinicLanding() {
  return (
    <div className="min-vh-100" style={{ background: "#DEDDDB" }}>
      {/* Top bar */}
      <div className="d-md-none" style={{ background: "#ffffff", padding: "16px" }}>
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2">
                <img
                    src={brandingA.logo}
                    alt={brandingA.name}
                    style={{ height: 36, objectFit: "contain" }}
                />
            </div>

            <button className="btn btn-sm btn-light rounded-pill px-3" style={{ color: "#ffffff", background: "#29235C"}}>
              Связаться
            </button>
          </div>
        </div>
      </div>

      <div className="container py-4 py-md-5">
        {/* Big title */}
        <div className="row">
          <div className="col-12 col-md-8">
            <h1
              className="fw-bold lh-1 mb-4"
              style={{
                color: "#29235C",
                fontSize: "clamp(40px, 5vw, 72px)",
              }}
            >
              Добро Пожаловать
              <br />
              В Нашу Клинику!
            </h1>
          </div>
        </div>

        {/* Main layout: left content card + right logo cards */}
        <div className="row g-4 align-items-stretch">
          {/* Left: big content card */}
          <div className="col-12 col-lg-7 order-2 order-lg-1">
            <div className="bg-white rounded-4 soft-card-shadow p-4 p-md-5" style={{ color: "#29235C" }}>
              <h5 className="fw-bold mb-2" >
                О Создателе Клиники
              </h5>
              <p className="text-secondary small mb-4" style={{ lineHeight: 1.5 }}>
                Отличительная черта нашей стоматологической клиники – функциональное лечение. Ведущий врач нашего центра врач-ортодонт и гнатолог – Блум Станислав Александрович – один из ведущих специалистов по болям в челюстно-лицевой области. Основываясь на новейших технологиях наш коллектив высокопрофессиональных специалистов сформировал лучший диагностический протокол для лечения мышечно-суставных нарушений.
              </p>

              <h5 className="fw-bold mb-2">
                Наша Философия
              </h5>
              <p className="text-secondary small mb-4" style={{ lineHeight: 1.5 }}>
                Если вы испытываете боли в области височно-нижнечелюстного сустава, ограничения при открывании рта, смещение челюсти в сторону при открывании рта, щелчки в суставах, то мы можем провести аксиографию, для оценки функционального состояния сустава. При болях в мышцах, повышенной стираемости зубов, снижении высоты прикуса, мы проводим электромиографию и оцениваем функциональное состояние мышц. При храпе, синдроме ночного апноэ, нарушениях сна, кроме консультации ЛОР-врача, мы проведем сомнографию, чтобы оценить количество кислорода в крови ночью, цикличность сна и частоту эпизодов бруксизма. По результату исследования качества сна при наличии показаний проведем консультацию сомнолога. <br /> Мы поможем сохранить вам здоровье!
              </p>

              <h5 className="fw-bold mb-3" style={{ color: "#2a2a5a" }}>
                Основные Направления
              </h5>

              {/* Direction buttons */}
              <div className="d-grid gap-3">
                <a
                  href="#"
                  className="btn text-white text-start d-flex align-items-center justify-content-between rounded-4 px-4 py-3"
                  style={{ background: "#29235C" }}
                >
                  <span className="fw-semibold">
                    Антиэйдж и нейромышечная стоматология
                  </span>
                  <ArrowPill />
                </a>

                <a
                  href="#"
                  className="btn text-white text-start d-flex align-items-center justify-content-between rounded-4 px-4 py-3"
                  style={{ background: "#58BCAD" }}
                >
                  <span className="fw-semibold">Композитный протокол</span>
                  <ArrowPill />
                </a>

                <a
                  href="#"
                  className="btn text-white text-start d-flex align-items-center justify-content-between rounded-4 px-4 py-3"
                  style={{ background: "#F6AB41" }}
                >
                  <span className="fw-semibold">Осанка, сон, дыхательные пути</span>
                  <ArrowPill />
                </a>
              </div>
            </div>
          </div>

          {/* Right: 2 cards on desktop; stacked nicely on mobile */}
            {/* Right: cards */}
         <div className="col-12 col-lg-5 order-1 order-lg-2 d-flex flex-column gap-4">
            {/* Site A */}
            <div className="flex-fill d-flex">
                <Link
                    to="/site-a"
                    className="bg-white rounded-4 soft-card-shadow p-3 p-md-4 position-relative w-100 d-flex flex-column text-decoration-none"
                >
                    <div className="position-absolute top-0 end-0 p-3 text-secondary">
                        <ArrowPill isWhite={false} />
                    </div>

                    <div className="flex-grow-1 d-flex align-items-center justify-content-start justify-content-lg-center">
                        <div className="w-80 w-lg-auto">
                        <img
                            src={brandingA.logo}
                            alt={brandingA.name}
                            style={{ width: "100%" }}
                        />
                        </div>
                    </div>
                </Link>
            </div>

            {/* Site B */}
            <div className="flex-fill d-flex">
                <Link
                    to="/site-b"
                    className="bg-white rounded-4 soft-card-shadow p-3 p-md-4 position-relative w-100 d-flex flex-column text-decoration-none"
                >
                    <div className="position-absolute top-0 end-0 p-3 text-secondary">
                        <ArrowPill isWhite={false} />
                    </div>

                    <div className="flex-grow-1 d-flex align-items-center justify-content-start justify-content-lg-center">
                        <div className="w-80 w-lg-auto">
                        <img
                            src={brandingB.logo}
                            alt={brandingB.name}
                            style={{ width: "100%" }}
                        />
                        </div>
                    </div>
                </Link>
            </div>
            </div>


        </div>
      </div>
    </div>
  );
}
