import { useState, useEffect, useRef } from "react";

// Import all baby shoot images for the rotating display
import image001 from "@/assets/baby-shoot/001.jpg";
import image0E0A6062 from "@/assets/baby-shoot/0E0A6062.jpg";
import image0E0A6131_1 from "@/assets/baby-shoot/0E0A6131_1.jpg";
import image0E0A6231 from "@/assets/baby-shoot/0E0A6231 NEW.jpg";
import image0E0A6350 from "@/assets/baby-shoot/0E0A6350 new.jpg";
import image0E0A6483 from "@/assets/baby-shoot/0E0A6483 NEW NEW.jpg";
import image0E0A8895 from "@/assets/baby-shoot/0E0A8895.jpg";
import image3E0A0449 from "@/assets/baby-shoot/3E0A0449.jpg";
import image3E0A5594 from "@/assets/baby-shoot/3E0A5594.jpg";
import image3E0A9064 from "@/assets/baby-shoot/3E0A9064.jpg";
import imageDSC05684 from "@/assets/baby-shoot/DSC05684.jpg";
import imageDSC05856 from "@/assets/baby-shoot/DSC05856.jpg";
import image_E0A2653 from "@/assets/baby-shoot/_E0A2653.jpg";
import image_E0A3933 from "@/assets/baby-shoot/_E0A3933.jpg";
import image_E0A4201 from "@/assets/baby-shoot/_E0A4201.jpg";
import image_E0A4315 from "@/assets/baby-shoot/_E0A4315.jpg";

const babyShootImages = [
  image001,
  image0E0A6062,
  image0E0A6131_1,
  image0E0A6231,
  image0E0A6350,
  image0E0A6483,
  image0E0A8895,
  image3E0A0449,
  image3E0A5594,
  image3E0A9064,
  imageDSC05684,
  imageDSC05856,
  image_E0A2653,
  image_E0A3933,
  image_E0A4201,
  image_E0A4315,
];

const RotatingBabyShootImage = () => {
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
        setCurrentIndex((prevIndex) => (prevIndex + 1) % babyShootImages.length);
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
        src={babyShootImages[currentIndex]}
        alt="Baby Shoot"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

export default RotatingBabyShootImage;