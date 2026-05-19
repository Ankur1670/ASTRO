"use client";

export default function PageBanner({ data }) {
  return (
    <section
      className="page-banner"
      style={{ backgroundImage: `url(${data.background})` }}
    >
      <div className="page-banner-overlay"></div>

      <div className="container">
        <div className="page-banner-content">
          <h1>{data.title}</h1>
          <p className="subtitle">{data.subtitle}</p>
          <p className="subline">{data.subline}</p>
        </div>
      </div>
    </section>
  );
}