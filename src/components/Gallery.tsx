"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import img1 from "../../public/images/gallery/gallery.jpg";
import img2 from "../../public/images/gallery/mahfil.jpg";
import img3 from "../../public/images/gallery/mahfil1.jpg";
import img4 from "../../public/images/gallery/waz.jpg";
import img5 from "../../public/images/gallery/mahfil1.jpg";
import img6 from "../../public/images/gallery/gallery.jpg";
interface GalleryImage {
  src: string | StaticImageData;
  alt: string;
  category: string;
}

const images: GalleryImage[] = [
  { src: img1, alt: "মাদরাসার ক্লাসরুম", category: "ক্লাসরুম" },
  { src: img2, alt: "ছাত্রদের হিফজ ক্লাস", category: "হিফজ ক্লাস" },
  {
    src: img3,
    alt: "মাদরাসার লাইব্রেরি",
    category: "লাইব্রেরি",
  },
  {
    src: img4,
    alt: "ছাত্রদের খেলাধুলা",
    category: "খেলাধুলা",
  },
  {
    src: img5,
    alt: "মাদরাসার প্রার্থনা হল",
    category: "প্রার্থনা হল",
  },
  {
    src: img6,
    alt: "ছাত্রদের সাংস্কৃতিক অনুষ্ঠান",
    category: "অনুষ্ঠান",
  },
];

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  // Close modal on Esc key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">গ্যালারি</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            আমাদের মাদরাসার বিভিন্ন কার্যক্রম ও অনুষ্ঠানের ছবি দেখুন
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              layoutId={`image-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg h-64"
              onClick={() => setSelectedImage({ ...image })}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-2">
                  <p className="font-semibold">{image.category}</p>
                  <p className="text-sm">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                layoutId={`image-${images.indexOf(selectedImage)}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-w-4xl max-h-full w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-[80vh]">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    className="object-contain rounded-lg"
                  />
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-colors"
                >
                  <X className="h-6 w-6 text-white" />
                </button>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg">
                  <p className="font-semibold">{selectedImage.category}</p>
                  <p className="text-sm">{selectedImage.alt}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
