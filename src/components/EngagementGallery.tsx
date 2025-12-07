import { useState } from "react";

// Import all engagement images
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

const EngagementGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {engagementImages.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-square overflow-hidden rounded-lg animate-scale-in"
            style={{ animationDelay: `${(index % 8) * 50}ms` }}
          >
            <img
              src={image}
              alt={`Engagement ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EngagementGallery;