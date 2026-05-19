"use client";
import { useEffect, useState } from "react";
import { heroSlides, heroContent } from "@/data/main";

const SLIDE_DURATION = 12000;
const EXIT_DURATION = 1200;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState("enter");

  const changeSlide = (direction) => {
    setAnimate("exit");

    setTimeout(() => {
      setCurrent((prev) =>
        direction === "next"
          ? (prev + 1) % heroSlides.length
          : (prev - 1 + heroSlides.length) % heroSlides.length
      );
      setAnimate("enter");
    }, EXIT_DURATION);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      changeSlide("next");
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`hero-bg ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        ></div>
      ))}

      {/* Overlay */}
      <div className="hero-overlay"></div>
      <img
        src="/images/overlay.png"
        alt="overlay"
        className="hero-overlay-img"
      />

      {/* Arrows */}
      <button
        className="hero-arrow left"
        onClick={() => changeSlide("prev")}
      >
        &#10094;
      </button>

      <button
        className="hero-arrow right"
        onClick={() => changeSlide("next")}
      >
        &#10095;
      </button>

      {/* Content */}
      <div className="hero-content">

        <div className="text-mask">
          <h1 className={`text-anim ${animate}`}>
            {heroContent.title}
          </h1>
        </div>

        <div className="text-mask">
          <p className={`text-anim delay ${animate}`}>
            {heroContent.subtitle}
          </p>
        </div>

        <div className="text-mask">
          <p className={`text-anim delay ${animate}`}>
            {heroContent.subtitles}
          </p>
        </div>

        <div className="hero-buttons text-mask">
          {heroContent.buttons.map((btn, i) => (
            <a
              key={i}
              href={btn.link}
              className={`btn-orange btn-anim ${animate}`}
            >
              {btn.text}
            </a>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="hero-progress">
        <div key={current} className="progress-fill"></div>
      </div>

    </section>
  );
}
