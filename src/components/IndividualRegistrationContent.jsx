"use client";

import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { individualRegistrationData as data } from "@/data/main";
import countries from "world-countries";

export default function IndividualRegistrationContent({ data }) {
  const recaptchaRef = useRef(null);

  const countryList = countries.map((c) => c.name.common).sort();

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = recaptchaRef.current.getValue();
    if (!token) {
      alert("Please verify reCAPTCHA");
      return;
    }
  };

  return (
    <section className="individual-registration-section">
      <div className="registration-container">

        {/* Banner */}
        <div className="registration-banner">
          <img src={data.bannerImage} alt="banner" />
        </div>

        {/* Green Header */}
        <div className="registration-header">
          <h3>{data.header.title}</h3>
          <p>{data.header.subtitle}</p>
        </div>


        {/* FORM */}
        <form onSubmit={handleSubmit} className="registration-form">

          <div className="form-grid">

            {/* Title */}
            <div className="form-group">
              <label>Title</label>
              <select>
                <option>Select</option>
                {data.dropdowns.title.map((item, i) => (
                  <option key={i}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>First Name</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Middle Name</label>
              <input type="text" placeholder="middle" />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select>
                <option>Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date of Birth (DD-MM-YYYY)</label>
              <input type="date" />
            </div>

            <div className="form-group">
              <label>E-Mail Address</label>
              <input type="email" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Nationality</label>
              <select>
                <option>Select</option>
                {countryList.map((country, i) => (
                  <option key={i}>{country}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Institution</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Street</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>City</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Post Code</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>State</label>
              <input type="text" placeholder="(required)" />
            </div>

            <div className="form-group">
              <label>Country</label>
              <select>
                <option>Select</option>
                {countryList.map((country, i) => (
                  <option key={i}>{country}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Participant</label>
              <select>
                <option>Select</option>
                {data.dropdowns.participant.map((item, i) => (
                  <option key={i}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Registration Category</label>
              <select>
                <option>Select</option>
                {data.dropdowns.registrationCategory.map((item, i) => (
                  <option key={i}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Precongress Course</label>
              <select>
                <option>Select</option>
                {data.dropdowns.yesNo.map((item, i) => (
                  <option key={i}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Membership Number</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Is this your first Meeting?</label>
              <select>
                <option>Select</option>
                {data.dropdowns.yesNo.map((item, i) => (
                  <option key={i}>{item}</option>
                ))}
              </select>
            </div>

          </div>

          <div className="captcha-wrapper">
            {/* <ReCAPTCHA
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
              ref={recaptchaRef}
            /> */}
          </div>

          <button type="submit" className="registration-submit">
            SUBMIT
          </button>

        </form>
      </div>
    </section>
  );
}