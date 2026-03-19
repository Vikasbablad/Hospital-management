import "./Hero.css";
import { useEffect, useState } from "react";

import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";
import img4 from "../../assets/img4.jpg";
import img5 from "../../assets/img5.jpg";

function Hero() {
  const images = [img1, img2, img3, img4, img5];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="hero" className="hero">
      {/* Background Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="hospital"
          className={`bg-image ${index === currentIndex ? "active" : ""}`}
        />
      ))}

      {/* Overlay Content */}
      <div className="hero-content">
        <h1>Smart Hospital Management System</h1>
        <p>Manage patients, doctors and appointments easily</p>
        <button>Book Appointment</button>
      </div>
    </div>
  );
}

export default Hero;
