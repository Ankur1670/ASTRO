"use client";
import { featuresData } from "@/data/main";

export default function FeaturesSection() {
  return (
    <section className="features-section">
      <div className="features-bg"></div>

      <div className="container">
        <div className="sec-title">
          <h2>Overview</h2>
        </div>

        <div className="row">
          {featuresData.map((item, index) => (
            <div
              key={index}
              className="col-lg-4 col-md-6 col-sm-12 feature-block h-100"
            >
              <div className="inner-box">
                <div className="image-box">
                  <div className="image">
                    <img src={item.image} alt={item.title} />
                  </div>
                </div>

                <div className="content-box">
                  <h5 className="title">{item.title}</h5>

                  {/* ✅ This will render <br> and <strong> properly */}
                  <div
                    className="text"
                    dangerouslySetInnerHTML={{ __html: item.text }}
                  />

                  {item.button && (
                    <a href={item.button.link} className="view-btn">
                      {item.button.text}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
