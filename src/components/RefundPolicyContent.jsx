export default function RefundPolicyContent({ data }) {
  return (
    <section className="refund-section">
      <div className="refund-container">
        <h2 className="refund-title">{data.title}</h2>

        {data.sections.map((section, index) => (
          <div key={index} className="refund-block">
            <h4 className="refund-heading">{section.heading}</h4>
            {section.paragraphs.map((para, i) => (
              <p key={i} className="refund-text">{para}</p>
            ))}
            {section.list && (
              <ul className="refund-list">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
