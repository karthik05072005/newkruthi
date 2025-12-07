import { useState, useEffect, useRef } from "react";

// Import all engagement images for the rotating display
import image0E0A0400 from "@/assets/engagement/0E0A0400.jpg";
import image11 from "@/assets/engagement/11.jpg";
import image179 from "@/assets/engagement/179.jpg";
import image3E0A2684s from "@/assets/engagement/3E0A2684s.jpg";
import image3E0A3565 from "@/assets/engagement/3E0A3565.jpg";
import image3E0A4998 from "@/assets/engagement/3E0A4998.jpg";
import image3E0A5263 from "@/assets/engagement/3E0A5263.jpg";
import image3E0A5791 from "@/assets/engagement/3E0A5791.jpg";
import image3E0A8862 from "@/assets/engagement/3E0A8862.jpg";
import imageIMG20200228WA0045 from "@/assets/engagement/IMG-20200228-WA0045.jpg";
import imageUntitled1EWT from "@/assets/engagement/Untitled-1EWT.jpg";
import image_DSC7772 from "@/assets/engagement/_DSC7772.jpg";
import image_DSC7837 from "@/assets/engagement/_DSC7837.jpg";
import image_DSC7912 from "@/assets/engagement/_DSC7912.jpg";
import imageEwe from "@/assets/engagement/ewe.jpg";

const engagementImages = [
  image0E0A0400,
  image11,
  image179,
  image3E0A2684s,
  image3E0A3565,
  image3E0A4998,
  image3E0A5263,
  image3E0A5791,
  image3E0A8862,
  imageIMG20200228WA0045,
  imageUntitled1EWT,
  image_DSC7772,
  image_DSC7837,
  image_DSC7912,
  imageEwe,
];

const RotatingEngagementImage = () => {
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
        setCurrentIndex((prevIndex) => (prevIndex + 1) % engagementImages.length);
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
        src={engagementImages[currentIndex]}
        alt="Engagement"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

export default RotatingEngagementImage;