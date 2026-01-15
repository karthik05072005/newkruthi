import { useState } from "react";
import { X } from "lucide-react";

// Import all new pre-wedding images
import image01 from "@/assets/pre-wedding/01.jpg";
import image042 from "@/assets/pre-wedding/04 (2).jpg";
import image053 from "@/assets/pre-wedding/05 (3).jpg";
import image13 from "@/assets/pre-wedding/13.jpg";
import image18 from "@/assets/pre-wedding/18.jpg";
import image1A34 from "@/assets/pre-wedding/1A (34).jpg";
import image1A35 from "@/assets/pre-wedding/1A (35).jpg";
import image24 from "@/assets/pre-wedding/2 (4).jpg";
import image204 from "@/assets/pre-wedding/20 (4).jpg";
import image3 from "@/assets/pre-wedding/3.jpg";
import image3E0A0314 from "@/assets/pre-wedding/3E0A0314.jpg";
import image3E0A4385 from "@/assets/pre-wedding/3E0A4385.jpg";
import image3E0A5215 from "@/assets/pre-wedding/3E0A5215.jpg";
import image3E0A5620 from "@/assets/pre-wedding/3E0A5620.jpg";
import image3E0A5898 from "@/assets/pre-wedding/3E0A5898.jpg";
import image4 from "@/assets/pre-wedding/4.jpg";
import image63 from "@/assets/pre-wedding/6 (3).jpg";
import image9 from "@/assets/pre-wedding/9.jpg";
import imageGURU37392 from "@/assets/pre-wedding/GURU3739-2.jpg";
import imageGURU3950Exposure from "@/assets/pre-wedding/GURU3950-Exposure.jpg";
import imageGURU4103 from "@/assets/pre-wedding/GURU4103.jpg";
import imageGYFYYRFUY11 from "@/assets/pre-wedding/GYFYYRFUY1 (1).jpg";
import imageGYFYYRFUY110 from "@/assets/pre-wedding/GYFYYRFUY1 (10).jpg";
import imageGYFYYRFUY111 from "@/assets/pre-wedding/GYFYYRFUY1 (11).jpg";
import imageGYFYYRFUY113 from "@/assets/pre-wedding/GYFYYRFUY1 (13).jpg";
import imageGYFYYRFUY116 from "@/assets/pre-wedding/GYFYYRFUY1 (16).jpg";
import imageGYFYYRFUY15 from "@/assets/pre-wedding/GYFYYRFUY1 (5).jpg";
import image_E0A0660 from "@/assets/pre-wedding/_E0A0660.jpg";
import image_E0A0664 from "@/assets/pre-wedding/_E0A0664.jpg";
import image_E0A0689 from "@/assets/pre-wedding/_E0A0689.jpg";
import image_E0A7574 from "@/assets/pre-wedding/_E0A7574.jpg";
import image_E0A7620t from "@/assets/pre-wedding/_E0A7620t.jpg";

// Create array of all imported images
const preWeddingImages = [
  image01,
  image042,
  image053,
  image13,
  image18,
  image1A34,
  image1A35,
  image24,
  image204,
  image3,
  image3E0A0314,
  image3E0A4385,
  image3E0A5215,
  image3E0A5620,
  image3E0A5898,
  image4,
  image63,
  image9,
  imageGURU37392,
  imageGURU3950Exposure,
  imageGURU4103,
  imageGYFYYRFUY11,
  imageGYFYYRFUY110,
  imageGYFYYRFUY111,
  imageGYFYYRFUY113,
  imageGYFYYRFUY116,
  imageGYFYYRFUY15,
  image_E0A0660,
  image_E0A0664,
  image_E0A0689,
  image_E0A7574,
  image_E0A7620t,
];

const PreWeddingGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {preWeddingImages.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-square overflow-hidden rounded-lg animate-scale-in"
            style={{ animationDelay: `${(index % 8) * 50}ms` }}
          >
            <img
              src={image}
              alt={`Pre-Wedding ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreWeddingGallery;