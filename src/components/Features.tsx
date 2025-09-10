"use client"
import { motion } from 'framer-motion';
import { Wifi, Book, Coffee, Shield, Clock, Award } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Book,
      title: 'আধুনিক লাইব্রেরি',
      description: 'বিশাল সংগ্রহের ইসলামিক বই ও সাহিত্য'
    },
    {
      icon: Wifi,
      title: 'ডিজিটাল লার্নিং',
      description: 'আধুনিক প্রযুক্তি ব্যবহার করে শিক্ষা প্রদান'
    },
    {
      icon: Shield,
      title: 'নিরাপদ পরিবেশ',
      description: 'ছাত্রদের জন্য সম্পূর্ণ নিরাপদ ও সুরক্ষিত পরিবেশ'
    },
    {
      icon: Coffee,
      title: 'খাবার সুবিধা',
      description: 'স্বাস্থ্যকর ও পুষ্টিকর খাবারের ব্যবস্থা'
    },
    {
      icon: Clock,
      title: '২৪/৭ সাপোর্ট',
      description: 'ছাত্রদের জন্য সার্বক্ষণিক সহায়তা'
    },
    {
      icon: Award,
      title: 'সার্টিফিকেশন',
      description: 'আন্তর্জাতিক মানের সার্টিফিকেট প্রদান'
    }
  ];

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
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            আমাদের সুবিধাসমূহ
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            আপনার সন্তানের শিক্ষা ও বিকাশের জন্য আমরা প্রদান করি সর্বোচ্চ মানের সুবিধা
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
