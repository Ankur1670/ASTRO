export default function ChargebackPolicyContent({ data }) {
  return (
    <section className="chargeback-section">
      <div className="chargeback-container">
        <h2 className="chargeback-title">{data.title}</h2>

        {data.sections.map((section, index) => (
          <div key={index} className="chargeback-block">
            <h4 className="chargeback-heading">{section.heading}</h4>
            {section.paragraphs.map((para, i) => (
              <p key={i} className="chargeback-text">{para}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
