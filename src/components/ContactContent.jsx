"use client";

import { socialMediaData } from "@/data/main";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiSend,
  FiTwitter,
  FiYoutube
} from "react-icons/fi";

export default function ContactContent({ data }) {
  const recaptchaRef = useRef(null);
  const router = useRouter();

  const [formData, setFormData] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://astro2026.org/contactform.php", // ✅ new PHP file
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            name: formData.fullname || "",
            email: formData.email || "",
            phone: formData.phone || "",
            subject: formData.subject || "",
            message: formData.message || "",
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        router.push("/thankyou");
      } else {
        alert("Something went wrong ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div className="row contact-row">

          {/* LEFT SIDE */}
          <div className="col-lg-6 contact-left">

            <p className="small-title">{data.left.smallTitle}</p>
            <h2 className="main-title">{data.left.title}</h2>

            <div className="form-box">
              <form onSubmit={handleSubmit} className="contact-form">

                {data.left.fields.map((field, index) => (
                  <div
                    key={index}
                    className={`form-group ${field.full ? "full" : ""}`}
                  >
                    {field.type === "textarea" ? (
                      <textarea
                        name={field.placeholder.toLowerCase().replace(/ /g, "")}
                        placeholder={field.placeholder}
                        onChange={handleChange} required
                      ></textarea>
                    ) : (
                      <input
                        type={field.type}
                        name={field.placeholder.toLowerCase().replace(/ /g, "")}
                        placeholder={field.placeholder}
                        onChange={handleChange} required
                      />
                    )}
                  </div>
                ))}

                <div className="form-group full submit-wrapper">
                  <button type="submit" className="exhibitor-submit-btn">
                    {data.left.submitText}
                  </button>
                </div>

              </form>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-6 contact-right">

            <p className="small-title">{data.right.smallTitle}</p>
            <h2 className="main-title">{data.right.title}</h2>

            <p className="description">{data.right.description}</p>

            <div className="map-wrapper">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  data.right.venue.address
                )}&output=embed`}
                width="100%"
                height="250"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>

            <div className="venue-box">
              <div className="venue-icon">
                <FiSend />
              </div>

              <div className="venue-text">
                <h5>{data.right.venue.title}</h5>
                <p>{data.right.venue.name}</p>
                <p>{data.right.venue.address}</p>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="social-links">
              {socialMediaData.socials.map((social, i) => {
                const icons = {
                  facebook: <FiFacebook />,
                  twitter: <FiTwitter />,
                  linkedin: <FiLinkedin />,
                  youtube: <FiYoutube />,
                  instagram: <FiInstagram />,
                };

                return (
                  <a key={i} href={social.link} target="_blank" rel="noopener noreferrer">
                    {icons[social.name]}
                  </a>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}