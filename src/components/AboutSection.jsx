"use client";
import { aboutData, ehaEventData } from "@/data/main";

export default function AboutSection() {
    return (
        <section className="about-section">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-12">
                        <div className="stats-container">
                            {ehaEventData.stats.map((item, i) => (
                                <div key={i} className="stat-card">
                                    <h2 className="fw-bold">{item.value}</h2>
                                    <p>{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 image-column">
                        <div className="image-box">
                            <span className="icon-shapes"></span>
                            <figure className="image">
                                <img src={aboutData.image} alt="venue" />
                            </figure>
                        </div>
                    </div>
                    {/* Content Column */}
                    <div className="col-lg-6 col-md-12 content-column">
                        <div className="inner-column">
                            <div className="sec-title">
                                <h2>{aboutData.title}</h2>

                                <h5>{aboutData.venue}</h5>

                                <h5 className="address">
                                    {aboutData.address.map((line, index) => (
                                        <span key={index}>
                                            {line}
                                            <br />
                                        </span>
                                    ))}
                                </h5>

                                <div className="text">
                                    {aboutData.description}
                                </div>

                                <p className="reach-title">
                                    <strong>{aboutData.reachTitle}</strong>
                                </p>

                                <div className="text">
                                    {aboutData.reachText}
                                </div>
                            </div>
                        </div>
                    </div>



                    <div className="col-12">
                        <div className="faq-section">
                            <h2 className="mb-3 fw-bold">FAQ's</h2>
                            <div className="accordion" id="faqAccordion">

                                {ehaEventData.faqs.map((faq, i) => (
                                    <div className="accordion-item" key={i}>

                                        <h2 className="accordion-header" id={`heading${i}`}>
                                            <button
                                                className={`accordion-button ${i !== 0 ? "collapsed" : ""}`}
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#collapse${i}`}
                                                aria-expanded={i === 0 ? "true" : "false"}
                                                aria-controls={`collapse${i}`}
                                            >
                                                {faq.question}
                                            </button>
                                        </h2>

                                        <div
                                            id={`collapse${i}`}
                                            className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`}
                                            aria-labelledby={`heading${i}`}
                                            data-bs-parent="#faqAccordion"
                                        >
                                            <div className="accordion-body">
                                                <ul>
                                                    {faq.answer.map((ans, j) => (
                                                        <li key={j}>{ans}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </section>
    );
}
