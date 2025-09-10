"use client"
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'মোহাম্মদ আহমেদ',
      role: 'অভিভাবক',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'আমার ছেলে এখানে হিফজ সম্পন্ন করেছে। শিক্ষকদের আন্তরিকতা ও যত্ন দেখে আমি মুগ্ধ। এটি একটি আদর্শ মাদরাসা।',
      rating: 5
    },
    {
      name: 'ফাতেমা খাতুন',
      role: 'ছাত্রী (সাবেক)',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'এখানে শিক্ষা গ্রহণ করে আমি কুরআনের প্রতি গভীর ভালোবাসা অর্জন করেছি। শিক্ষকরা খুবই যোগ্য ও আন্তরিক।',
      rating: 5
    },
    {
      name: 'আব্দুল করিম',
      role: 'অভিভাবক',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'মাদরাসার পরিবেশ খুবই শান্তিপূর্ণ। ছাত্রদের নৈতিক শিক্ষার পাশাপাশি আধুনিক শিক্ষাও দেওয়া হয়।',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            ছাত্র ও অভিভাবকদের মতামত
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            আমাদের শিক্ষার্থী ও তাদের অভিভাবকদের সন্তুষ্টি আমাদের সবচেয়ে বড় পুরস্কার
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-emerald-200" />
              
              <div className="flex items-center mb-4">
                <Image
                height={200}
                width={200}
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-slate-600 italic">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
