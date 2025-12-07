import { useState, useEffect, useRef } from "react";

// Import all pre-wedding images for the rotating display
import image0E0A3180 from "@/assets/pre-wedding/0E0A3180.jpg";
import image0E0A4520 from "@/assets/pre-wedding/0E0A4520.jpg";
import image0E0A4623 from "@/assets/pre-wedding/0E0A4623.jpg";
import imageDSC00672 from "@/assets/pre-wedding/DSC00672.jpg";
import imageDSC00708 from "@/assets/pre-wedding/DSC00708.jpg";
import imageDSC00755 from "@/assets/pre-wedding/DSC00755.jpg";
import imageDSC01044 from "@/assets/pre-wedding/DSC01044.jpg";
import imageDSC01175 from "@/assets/pre-wedding/DSC01175.jpg";
import imageDSC01699 from "@/assets/pre-wedding/DSC01699.jpg";
import imageDSC04120 from "@/assets/pre-wedding/DSC04120.jpg";
import imageDSC04475 from "@/assets/pre-wedding/DSC04475.jpg";
import imageDSC05068 from "@/assets/pre-wedding/DSC05068.jpg";
import imageDSC06704 from "@/assets/pre-wedding/DSC06704.jpg";
import image_DSC1462 from "@/assets/pre-wedding/_DSC1462.jpg";
import image_DSC1654 from "@/assets/pre-wedding/_DSC1654.jpg";
import image_DSC1835 from "@/assets/pre-wedding/_DSC1835.jpg";
import image_DSC2001 from "@/assets/pre-wedding/_DSC2001.jpg";
import image_DSC2108 from "@/assets/pre-wedding/_DSC2108.jpg";
import image_DSC2227 from "@/assets/pre-wedding/_DSC2227.jpg";
import image_DSC6694 from "@/assets/pre-wedding/_DSC6694.jpg";
import image_DSC6920 from "@/assets/pre-wedding/_DSC6920.jpg";
import image_DSC7284 from "@/assets/pre-wedding/_DSC7284.jpg";
import image_DSC7535 from "@/assets/pre-wedding/_DSC7535.jpg";
import image_DSC7614 from "@/assets/pre-wedding/_DSC7614.jpg";
import image_E0A0448 from "@/assets/pre-wedding/_E0A0448.jpg";
import image_E0A0532 from "@/assets/pre-wedding/_E0A0532.jpg";
import image_E0A0802Edit from "@/assets/pre-wedding/_E0A0802-Edit.jpg";
import image_E0A3041ED from "@/assets/pre-wedding/_E0A3041ED.jpg";
import image_E0A7153g from "@/assets/pre-wedding/_E0A7153g.jpg";

const preWeddingImages = [
  image0E0A3180,
  image0E0A4520,
  image0E0A4623,
  imageDSC00672,
  imageDSC00708,
  imageDSC00755,
  imageDSC01044,
  imageDSC01175,
  imageDSC01699,
  imageDSC04120,
  imageDSC04475,
  imageDSC05068,
  imageDSC06704,
  image_DSC1462,
  image_DSC1654,
  image_DSC1835,
  image_DSC2001,
  image_DSC2108,
  image_DSC2227,
  image_DSC6694,
  image_DSC6920,
  image_DSC7284,
  image_DSC7535,
  image_DSC7614,
  image_E0A0448,
  image_E0A0532,
  image_E0A0802Edit,
  image_E0A3041ED,
  image_E0A7153g,
];

const RotatingPreWeddingImage = () => {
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
        setCurrentIndex((prevIndex) => (prevIndex + 1) % preWeddingImages.length);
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
        src={preWeddingImages[currentIndex]}
        alt="Pre-Wedding"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

export default RotatingPreWeddingImage;