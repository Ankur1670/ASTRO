"use client";

import { exhibitorFormData } from "@/data/main";
import ExhibitorForm from "./ExhibitorForm";

export default function RegistrationContent({ data }) {
  return (
    <section className="registration-section">
      <div className="container">
        <div className="row">

          {/* LEFT CONTENT */}
          <div className="col-md-6">
            <div className="registration-container">

              {/* Header */}
              {data.title && (
                <div className="registration-header">
                  <h2 className="registration-title">{data.title}</h2>

                  {data.button && (
                    <a href={data.button.link} className="registration-btn">
                      {data.button.text}
                    </a>
                  )}
                </div>
              )}

              {/* 🔥 Dynamic Content */}
              {data.contentBlocks?.map((block, index) => {
                switch (block.type) {
                  case "paragraph":
                    return (
                      <p key={index} className="registration-text">
                        {block.content}
                      </p>
                    );

                  case "heading":
                    return (
                      <h4 key={index} className="registration-subtitle">
                        {block.content}
                      </h4>
                    );

                  case "list":
                    return (
                      <ul key={index} className="terms-list">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    );
                  case "table":
                    return (
                      <div key={index} className="table-wrapper my-4">
                        <table className="table">
                          <thead>
                            <tr>
                              {block.headers.map((header, i) => (
                                <th key={i}>{header}</th>
                              ))}
                            </tr>
                          </thead>

                          <tbody>
                            {block.rows.map((row, i) => (
                              <tr key={i}>
                                {row.map((cell, j) => (
                                  <td key={j}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );

                  default:
                    return null;
                }
              })}

            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="col-md-6">
            <ExhibitorForm form={exhibitorFormData.form} />
          </div>

        </div>
      </div>
    </section>
  );
}