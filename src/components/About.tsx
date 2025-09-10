"use client"
import { motion } from 'framer-motion';
import { Heart, Target, Users, BookOpen } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'মানবিক মূল্যবোধ',
      description: 'ইসলামের মূল্যবোধ ও নৈতিকতার শিক্ষা প্রদান'
    },
    {
      icon: Target,
      title: 'উচ্চ লক্ষ্য',
      description: 'ছাত্রদের জীবনের সর্বোচ্চ লক্ষ্য অর্জনের প্রেরণা'
    },
    {
      icon: Users,
      title: 'সম্প্রদায়',
      description: 'একটি শক্তিশালী ইসলামিক সম্প্রদায় গঠন'
    },
    {
      icon: BookOpen,
      title: 'জ্ঞানের আলো',
      description: 'কুরআন ও হাদিসের জ্ঞানের আলো ছড়িয়ে দেওয়া'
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
            আমাদের সম্পর্কে
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            দারুস সালাম নূরানী হিফজুল কুরআন মাদরাসা ইসলামিক শিক্ষার মাধ্যমে আগামী প্রজন্মকে গড়ে তুলতে প্রতিশ্রুতিবদ্ধ একটি প্রতিষ্ঠান।
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">আমাদের লক্ষ্য</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              আমাদের মাদরাসা প্রতিষ্ঠিত হয়েছে ২০১০ সালে, এবং এখন পর্যন্ত হাজারো ছাত্র-ছাত্রীকে ইসলামিক শিক্ষায় শিক্ষিত করেছে। আমাদের লক্ষ্য হলো কুরআনের হিফজ, নূরানী শিক্ষা এবং ইসলামিক মূল্যবোধের মাধ্যমে একটি আলোকিত প্রজন্ম গড়ে তোলা।
            </p>
            <p className="text-slate-600 leading-relaxed">
              আমরা বিশ্বাস করি যে প্রত্যেক শিশু একটি সম্ভাবনা, এবং সঠিক শিক্ষার মাধ্যমে তাদেরকে সফল মানুষ হিসেবে গড়ে তুলতে পারি।
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Image
            height={200}
            width={200}
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="মাদরাসার ক্লাসরুম"
              className="rounded-2xl shadow-2xl w-full h-80 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {values.map((value, index) => (
            <div key={index} className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h4>
              <p className="text-slate-600 text-sm">{value.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;