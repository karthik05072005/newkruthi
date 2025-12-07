import { useState, useEffect } from "react";

// Import all baby shoot images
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

const BabyShootGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {babyShootImages.map((image, index) => (
          <div
            key={index}
            className="relative aspect-square overflow-hidden rounded-lg animate-scale-in"
            style={{ animationDelay: `${(index % 8) * 50}ms` }}
          >
            <img
              src={image}
              alt={`Baby shoot ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BabyShootGallery;