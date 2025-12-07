import { useState, useEffect, useRef } from "react";

// Import all portrait images for the rotating display
import image20210404DSC07108 from "@/assets/portrait/20210404-DSC07108.jpg";
import image20210404DSC07671 from "@/assets/portrait/20210404-DSC07671.jpg";
import image20210404DSC07686 from "@/assets/portrait/20210404-DSC07686.jpg";
import imageDSC01538 from "@/assets/portrait/DSC01538.jpg";
import image_DSC0994 from "@/assets/portrait/_DSC0994.jpg";
import image_DSC1169 from "@/assets/portrait/_DSC1169.jpg";
import image_DSC1172 from "@/assets/portrait/_DSC1172.jpg";
import image_DSC5952 from "@/assets/portrait/_DSC5952.jpg";
import image_DSC6393 from "@/assets/portrait/_DSC6393.jpg";
import image_DSC6415 from "@/assets/portrait/_DSC6415.jpg";
import image_DSC6431 from "@/assets/portrait/_DSC6431.jpg";
import image_DSC6520 from "@/assets/portrait/_DSC6520.jpg";

const portraitsImages = [
  image20210404DSC07108,
  image20210404DSC07671,
  image20210404DSC07686,
  imageDSC01538,
  image_DSC0994,
  image_DSC1169,
  image_DSC1172,
  image_DSC5952,
  image_DSC6393,
  image_DSC6415,
  image_DSC6431,
  image_DSC6520,
];

const RotatingPortraitsImage = () => {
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
        setCurrentIndex((prevIndex) => (prevIndex + 1) % portraitsImages.length);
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
        src={portraitsImages[currentIndex]}
        alt="Portraits"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

export default RotatingPortraitsImage;