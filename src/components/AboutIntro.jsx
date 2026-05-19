"use client";

export default function AboutIntro({ data }) {
  return (
    <section className="about-intro-section">
      <div className="about-intro-container">
        <div className="about-intro-content">
          <h2 className="about-intro-title">{data.title}</h2>

          <div className="about-intro-text">
            {data.content.split("\n").map((para, i) =>
              para.trim() ? <p key={i}>{para.trim()}</p> : null
            )}
          </div>
        </div>
      </div>
    </section>
  );
}