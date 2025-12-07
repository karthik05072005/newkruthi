import { useState } from "react";
import { X } from "lucide-react";

// Import all maternity images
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

// Create array of all imported images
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

const MaternityGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {maternityImages.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-square overflow-hidden rounded-lg animate-scale-in"
            style={{ animationDelay: `${(index % 8) * 50}ms` }}
          >
            <img
              src={image}
              alt={`Maternity ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaternityGallery;