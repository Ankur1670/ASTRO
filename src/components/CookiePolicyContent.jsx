export default function CookiePolicyContent({ data }) {
  return (
    <section className="cookie-policy-section">
      <div className="cookie-container">

        <h2 className="cookie-title">{data.title}</h2>

        <p className="cookie-intro">{data.intro}</p>

        {data.sections.map((section, index) => (
          <div key={index} className="cookie-block">

            <h4 className="cookie-heading">{section.heading}</h4>

            {section.content.map((para, i) => (
              <p key={i} className="cookie-text">
                {para}
              </p>
            ))}

            {section.email && (
              <p className="cookie-text">
                <a
                  href={`mailto:${section.email}`}
                  className="cookie-email"
                >
                  {section.email}
                </a>
              </p>
            )}

          </div>
        ))}

      </div>
    </section>
  );
}