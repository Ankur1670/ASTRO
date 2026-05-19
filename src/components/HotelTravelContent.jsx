"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { heroContent } from "@/data/main";

export default function HotelTravelContent({ data }) {
  const recaptchaRef = useRef(null);
  const router = useRouter();

  const [formData, setFormData] = useState({});

  // ✅ Convert date to YYYY-MM-DD
  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  // ✅ Get min & max range
  const startDate = new Date(heroContent.startDate);
  const endDate = new Date(heroContent.endDate);

  const minDateObj = new Date(startDate);
  minDateObj.setDate(minDateObj.getDate() - 15);

  const maxDateObj = new Date(endDate);
  maxDateObj.setDate(maxDateObj.getDate() + 15);

  const minDate = formatDate(minDateObj);
  const maxDate = formatDate(maxDateObj);

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedData = { ...formData, [name]: value };

    // ✅ Ensure checkout >= checkin
    if (name === "checkIn" && formData.checkOut && value > formData.checkOut) {
      updatedData.checkOut = "";
    }

    setFormData(updatedData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://astro2026.org/hotelregistration.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            fullName: formData.fullName || "",
            email: formData.email || "",
            phone: formData.phone || "",
            rooms: formData.rooms || "",
            checkIn: formData.checkIn || "",
            checkOut: formData.checkOut || "",
            hotelBudget: formData.hotelBudget || "",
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
    <section className="hotel-section">
      <div className="container">
        <div className="row">

          <div className="col-12">
            <div className="hotel-details">
              <h2 className="hotel-title">{data.details.title}</h2>
              <p className="hotel-desc mb-3">{data.details.desc}</p>
            </div>
          </div>

          {/* LEFT SIDE - FORM */}
          <div className="col-md-6">
            <div className="hotel-container">
              <div className="hotel-form-card">

                <div className="hotel-form-header">
                  <h4>{data.form.title}</h4>
                </div>

                <form className="hotel-form" onSubmit={handleSubmit}>
                  {data.form.fields.map((field, i) => (
                    <div
                      key={i}
                      className={`hotel-form-group ${field.full ? "full" : ""}`}
                    >
                      <label>{field.label}</label>

                      {field.type === "select" ? (
                        <select name={field.name} onChange={handleChange} required>
                          <option value="">Select Hotel & Budget</option>
                          <option value="3 Star (USD 150 - USD 200)">
                            3 Star (USD 150 - USD 200)
                          </option>
                          <option value="4 Star (USD 200 - USD 300)">
                            4 Star (USD 200 - USD 300)
                          </option>
                          <option value="5 Star (USD 300 And Above)">
                            5 Star (USD 300 And Above)
                          </option>
                        </select>
                      ) : field.type === "date" ? (
                        <input
                          type="date"
                          name={field.name}
                          min={minDate}
                          max={maxDate}
                          onChange={handleChange} required
                        />
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          onChange={handleChange} required
                        />
                      )}
                    </div>
                  ))}

                  <button type="submit" className="hotel-submit-btn">
                    SUBMIT
                  </button>
                </form>

              </div>
            </div>
          </div>

          {/* RIGHT SIDE - HOTEL CATEGORIES */}
          <div className="col-md-6">
            <div className="hotel-categories">

              <h3 className="hotel-category-title">Our Hotel Categories</h3>

              {data.categories.map((cat, i) => (
                <div key={i} className="hotel-category-item">
                  <h5 className="my-3 category-heading">{cat.title}</h5>
                  <p className="category-subtitle">{cat.subtitle}</p>

                  <ul>
                    {cat.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>

                  {i !== data.categories.length - 1 && <hr />}
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}