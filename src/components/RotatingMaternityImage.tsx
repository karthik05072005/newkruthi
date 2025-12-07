import { useState, useEffect, useRef } from "react";

// Import all maternity images for the rotating display
import image0E0A4139Edit146 from "@/assets/maternity/0E0A4139 (146)-Edit.jpg";
import image0E0A4139Edit171 from "@/assets/maternity/0E0A4139 (171)-Edit-2.jpg";
import image0E0A4139Edit270 from "@/assets/maternity/0E0A4139 (270)-Edit.jpg";
import image0E0A4139Edit44 from "@/assets/maternity/0E0A4139 (44)-Edit.jpg";
import image0E0A4859 from "@/assets/maternity/0E0A4859.jpg";
import image0E0A5012 from "@/assets/maternity/0E0A5012.jpg";
import image3E0A2059 from "@/assets/maternity/3E0A2059-2.jpg";
import image3E0A4558Edit from "@/assets/maternity/3E0A4558-Edit.jpg";
import image3E0A5916 from "@/assets/maternity/3E0A5916.jpg";
import image_E0A4464 from "@/assets/maternity/_E0A4464.jpg";
import image_E0A4569 from "@/assets/maternity/_E0A4569.jpg";
import image_E0A4673 from "@/assets/maternity/_E0A4673.jpg";
import image_E0A4756 from "@/assets/maternity/_E0A4756.jpg";
import image_E0A6515 from "@/assets/maternity/_E0A6515.jpg";
import image_E0A6544 from "@/assets/maternity/_E0A6544.jpg";
import image_E0A6645 from "@/assets/maternity/_E0A6645.jpg";
import image_MGL7197 from "@/assets/maternity/_MGL7197.jpg";
import imagePad from "@/assets/maternity/pad.jpg";

const maternityImages = [
  image0E0A4139Edit146,
  image0E0A4139Edit171,
  image0E0A4139Edit270,
  image0E0A4139Edit44,
  image0E0A4859,
  image0E0A5012,
  image3E0A2059,
  image3E0A4558Edit,
  image3E0A5916,
  image_E0A4464,
  image_E0A4569,
  image_E0A4673,
  image_E0A4756,
  image_E0A6515,
  image_E0A6544,
  image_E0A6645,
  image_MGL7197,
  imagePad,
];

const RotatingMaternityImage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % maternityImages.length);
      }, 5000); // Change image every 5 seconds
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isVisible]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <img
        src={maternityImages[currentIndex]}
        alt="Maternity"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

export default RotatingMaternityImage;