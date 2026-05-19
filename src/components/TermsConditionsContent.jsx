export default function TermsConditionsContent({ data }) {
  return (
    <section className="terms-section">
      <div className="terms-container">
        <h2 className="terms-title">{data.title}</h2>
        <p className="terms-updated">{data.lastUpdated}</p>

        {data.sections.map((section, index) => (
          <div key={index} className="terms-block">
            <h4 className="terms-heading">{section.heading}</h4>

            {section.description && (
              <p className="terms-text">{section.description}</p>
            )}

            {section.link && (
              <a
                href={section.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="terms-link"
              >
                {section.link.label}
              </a>
            )}

            {section.paragraphs &&
              section.paragraphs.map((para, i) => (
                <p key={i} className="terms-text">{para}</p>
              ))}

            {section.list && (
              <ul className="terms-list">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}

            {section.email && (
              <p className="terms-text">
                <a href={`mailto:${section.email}`} className="terms-link">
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
