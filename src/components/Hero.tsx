"use client"
import React from 'react';
    import { motion } from 'framer-motion';
    import { BookOpen, Users, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

    const Hero = () => {
      const stats = [
        { icon: BookOpen, label: 'হিফজ সম্পন্ন', value: '৫০০+' },
        { icon: Users, label: 'বর্তমান ছাত্র', value: '২০০+' },
        { icon: Award, label: 'অভিজ্ঞতার বছর', value: '১৫+' }
      ];

      return (
        <section className="relative bg-gradient-to-br from-emerald-50 to-sky-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
                  <span className="text-emerald-600">দারুস সালাম নূরানী</span><br />
                  হিফজুল কুরআন মাদরাসা
                </h1>
                <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                  পবিত্র কুরআন হিফজ ও ইসলামিক শিক্ষার মাধ্যমে আগামী প্রজন্মকে আলোকিত মানুষ হিসেবে গড়ে তোলার লক্ষ্যে আমাদের অগ্রযাত্রা।
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/admissions"
                    className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors text-center"
                  >
                    ভর্তি হন
                  </Link>
                  <Link
                    href="/about"
                    className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-colors text-center"
                  >
                    আরও জানুন
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <Image
                height={100}
                width={100}
                  src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="মাদরাসার ছবি"
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
            >
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                  <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</h3>
                  <p className="text-slate-600">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      );
    };

    export default Hero;