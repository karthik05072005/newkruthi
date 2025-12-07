import { useState } from "react";
import { X } from "lucide-react";

// Import all portrait images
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

// Create array of all imported images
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

const PortraitsGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {portraitsImages.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-square overflow-hidden rounded-lg animate-scale-in"
            style={{ animationDelay: `${(index % 8) * 50}ms` }}
          >
            <img
              src={image}
              alt={`Portraits ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortraitsGallery;