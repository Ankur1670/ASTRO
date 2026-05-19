"use client";

import { exhibitorFormData } from "@/data/main";
import ExhibitorForm from "./ExhibitorForm";

export default function ExhibitorContent({ data }) {
  return (
    <section className="exhibitor-section">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <ExhibitorForm form={exhibitorFormData.form} />
          </div>

          <div className="col-md-8">
            <div className="exhibitor-container">
              <div className="exhibitor-content">

                {data.heroLabel && (
                  <span className="hero-label">{data.heroLabel}</span>
                )}

                {data.title && <h2>{data.title}</h2>}

                {/* 🔥 Dynamic Content Renderer */}
                {data.contentBlocks?.map((block, index) => {
                  switch (block.type) {
                    case "paragraph":
                      return <p key={index}>{block.content}</p>;

                    case "heading":
                      return <h4 key={index}>{block.content}</h4>;

                    case "list":
                      return (
                        <ul key={index} className="mt-3">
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

                {data.image && (
                  <div className="exhibitor-image">
                    <img src={data.image} alt="Exhibitor" />
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}