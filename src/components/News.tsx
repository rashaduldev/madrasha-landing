"use client"
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const News = () => {
  const newsItems = [
    {
      id: 1,
      title: 'বার্ষিক হিফজ প্রতিযোগিতা ২০২৪',
      excerpt: 'আমাদের বার্ষিক হিফজ প্রতিযোগিতা সফলভাবে সম্পন্ন হয়েছে। ৫০ জন ছাত্র অংশগ্রহণ করেছে।',
      date: '১৫ জানুয়ারি, ২০২৪',
      readTime: '৩ মিনিট',
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      title: 'নতুন শিক্ষা বর্ষের ভর্তি শুরু',
      excerpt: '২০২৪-২৫ শিক্ষা বর্ষের ভর্তি কার্যক্রম শুরু হয়েছে। সীমিত আসন বাকি আছে।',
      date: '১০ জানুয়ারি, ২০২৪',
      readTime: '২ মিনিট',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      title: 'মাদরাসা উন্নয়ন প্রকল্পের অগ্রগতি',
      excerpt: 'নতুন ভবন নির্মাণ প্রকল্পের ৭০% কাজ সম্পন্ন হয়েছে। শীঘ্রই উদ্বোধন হবে।',
      date: '৫ জানুয়ারি, ২০২৪',
      readTime: '৪ মিনিট',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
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
            সর্বশেষ খবর
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            আমাদের মাদরাসার সাম্প্রতিক কার্যক্রম ও ঘটনাবলী জানুন
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <Image
              height={200}
              width={200}
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <div className="flex items-center text-sm text-slate-600 mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">{item.date}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{item.readTime} পড়া</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                <Link
                  href={`/news/${item.id}`}
                  className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
                >
                  আরও পড়ুন
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/news"
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center"
          >
            সব খবর দেখুন
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default News;