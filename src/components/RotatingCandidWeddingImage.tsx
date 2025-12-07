import { useState, useEffect, useRef } from "react";

// Import all candid wedding images for the rotating display
import image01 from "@/assets/candid-wedding/01 (9).jpg";
import image01DSC00007 from "@/assets/candid-wedding/01DSC00007 (465).jpg";
import image0E0A2095 from "@/assets/candid-wedding/0E0A2095.jpg";
import image0E0A5615 from "@/assets/candid-wedding/0E0A5615.jpg";
import image0E0A7994 from "@/assets/candid-wedding/0E0A7994.jpg";
import image13 from "@/assets/candid-wedding/13 (4).jpg";
import image3E0A5654 from "@/assets/candid-wedding/3E0A5654.jpg";
import image4 from "@/assets/candid-wedding/4 (5).jpg";
import imageDSC00544 from "@/assets/candid-wedding/DSC00544.jpg";
import imageDSC01226 from "@/assets/candid-wedding/DSC01226.jpg";
import imageDSC01357 from "@/assets/candid-wedding/DSC01357.jpg";
import imageDSC06817 from "@/assets/candid-wedding/DSC06817.jpg";
import imageDSC09211 from "@/assets/candid-wedding/DSC09211.jpg";
import imageGUGUFUFYFUFYFUFUYF from "@/assets/candid-wedding/GUGUFUFYFUFYFUFUYF.jpg";
import imageIMG20200228WA0133 from "@/assets/candid-wedding/IMG-20200228-WA0133.jpg";
import imageIMG20200228WA0138 from "@/assets/candid-wedding/IMG-20200228-WA0138.jpg";
import imageIMG20200228WA0146 from "@/assets/candid-wedding/IMG-20200228-WA0146.jpg";
import image_DSC0373 from "@/assets/candid-wedding/_DSC0373.jpg";
import image_DSC0444 from "@/assets/candid-wedding/_DSC0444.jpg";
import image_DSC1619 from "@/assets/candid-wedding/_DSC1619.jpg";
import image_DSC2120 from "@/assets/candid-wedding/_DSC2120.jpg";
import image_DSC2365 from "@/assets/candid-wedding/_DSC2365.jpg";
import image_DSC2554 from "@/assets/candid-wedding/_DSC2554.jpg";
import image_DSC3955 from "@/assets/candid-wedding/_DSC3955.jpg";
import image_DSC5400 from "@/assets/candid-wedding/_DSC5400.jpg";
import image_DSC5786 from "@/assets/candid-wedding/_DSC5786.jpg";
import image_DSC7303 from "@/assets/candid-wedding/_DSC7303.jpg";
import imageMonika1 from "@/assets/candid-wedding/monika 1 (17).jpg";

const candidWeddingImages = [
  image01,
  image01DSC00007,
  image0E0A2095,
  image0E0A5615,
  image0E0A7994,
  image13,
  image3E0A5654,
  image4,
  imageDSC00544,
  imageDSC01226,
  imageDSC01357,
  imageDSC06817,
  imageDSC09211,
  imageGUGUFUFYFUFYFUFUYF,
  imageIMG20200228WA0133,
  imageIMG20200228WA0138,
  imageIMG20200228WA0146,
  image_DSC0373,
  image_DSC0444,
  image_DSC1619,
  image_DSC2120,
  image_DSC2365,
  image_DSC2554,
  image_DSC3955,
  image_DSC5400,
  image_DSC5786,
  image_DSC7303,
  imageMonika1,
];

const RotatingCandidWeddingImage = () => {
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
        setCurrentIndex((prevIndex) => (prevIndex + 1) % candidWeddingImages.length);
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
        src={candidWeddingImages[currentIndex]}
        alt="Candid Wedding"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

export default RotatingCandidWeddingImage;