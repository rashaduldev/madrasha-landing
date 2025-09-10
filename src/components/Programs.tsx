"use client"
    import { motion } from 'framer-motion';
    import { BookOpen, Star, Clock, Users } from 'lucide-react';

    const Programs = () => {
      const programs = [
        {
          title: 'নূরানী কোর্স',
          description: 'কুরআন শুদ্ধভাবে পড়ার জন্য প্রাথমিক শিক্ষা',
          duration: '৬ মাস',
          students: '৫০+',
          features: ['কায়দা শিক্ষা', 'তাজবীদ', 'সহীহ উচ্চারণ']
        },
        {
          title: 'হিফজুল কুরআন',
          description: 'পবিত্র কুরআনের সম্পূর্ণ হিফজ কোর্স',
          duration: '২-৩ বছর',
          students: '১০০+',
          features: ['সম্পূর্ণ কুরআন হিফজ', 'তাজবীদ শিক্ষা', 'দোয়া ও সূরা']
        },
        {
          title: 'আরবি ভাষা শিক্ষা',
          description: 'আরবি ভাষার ব্যাকরণ ও সাহিত্য শিক্ষা',
          duration: '১ বছর',
          students: '৩০+',
          features: ['আরবি ব্যাকরণ', 'সাহিত্য', 'কথোপকথন']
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
                আমাদের শিক্ষা কার্যক্রম
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                বিভিন্ন বয়সের শিক্ষার্থীদের জন্য বিশেষভাবে প্রস্তুতকৃত কোর্স সমূহ
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="bg-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{program.title}</h3>
                  <p className="text-slate-600 mb-4">{program.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-emerald-600" />
                      <span className="text-sm text-slate-600">{program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-sky-500" />
                      <span className="text-sm text-slate-600">{program.students}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {program.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      );
    };

    export default Programs;
