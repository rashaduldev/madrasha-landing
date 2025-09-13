import React from 'react';
    import { MapPin, Phone, Mail, BookOpen } from 'lucide-react'; 
import Link from 'next/link';

    const Footer = () => {
      return (
        <footer className="bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-emerald-600 p-2 rounded-lg">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">দারুস সালাম নূরানী</h3>
                    <p className="text-emerald-400">হিফজুল কুরআন মাদরাসা</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  আমাদের মাদরাসা ইসলামিক শিক্ষার মাধ্যমে আগামী প্রজন্মকে গড়ে তুলতে প্রতিশ্রুতিবদ্ধ।
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">যোগাযোগের তথ্য</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">
                      চতুরা বাজার সোনার জুম্মা<br />
                        রাজারহাট কুড়িগ্রাম, বাংলাদেশ
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">01603010103</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">chotura.madrasha@gmail.com</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">দ্রুত লিংক</h4>
                <div className="space-y-2">
                  <Link href="/about" className="block text-gray-300 hover:text-emerald-400 text-sm transition-colors">
                    আমাদের সম্পর্কে
                  </Link>
                  <Link href="/programs" className="block text-gray-300 hover:text-emerald-400 text-sm transition-colors">
                    শিক্ষা কার্যক্রম
                  </Link>
                  <Link href="/admissions" className="block text-gray-300 hover:text-emerald-400 text-sm transition-colors">
                    ভর্তি তথ্য
                  </Link>
                  <Link href="/contact" className="block text-gray-300 hover:text-emerald-400 text-sm transition-colors">
                    যোগাযোগ
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                © ২০২৫ দারুস সালাম নূরানী হিফজুল কুরআন মাদরাসা। সকল অধিকার সংরক্ষিত।
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Built with ❤️ by <a rel="nofollow" target="_blank" href="https://uivibe.me" className="text-emerald-400 hover:text-emerald-300">uivibe.me</a>
              </p>
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;