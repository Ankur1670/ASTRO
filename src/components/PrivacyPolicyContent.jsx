export default function PrivacyPolicyContent({ data }) {
  return (
    <section className="privacy-policy-section">
      <div className="privacy-container">

        <h2 className="privacy-title">{data.title}</h2>

        <p className="privacy-updated">{data.lastUpdated}</p>

        {data.intro.map((item, index) => (
          <p key={index} className="privacy-text">
            {item.text}
            {item.link && (
              <a
                href={item.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="privacy-link"
              >
                {item.link.label}
              </a>
            )}
            {item.continuation}
          </p>
        ))}

        {data.sections.map((section, index) => (
          <div key={index} className="privacy-block">

            <h4 className="privacy-heading">{section.heading}</h4>

            {section.description && (
              <p className="privacy-text">{section.description}</p>
            )}

            {section.paragraphs &&
              section.paragraphs.map((para, i) => (
                <p key={i} className="privacy-text">{para}</p>
              ))}

            {section.list && (
              <ul className="privacy-list">
                {section.list.map((item, i) => (
                  <li key={i}>
                    <strong>{item.title}</strong> {item.content}
                  </li>
                ))}
              </ul>
            )}

            {section.email && (
              <p className="privacy-text">
                <a
                  href={`mailto:${section.email}`}
                  className="privacy-link"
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