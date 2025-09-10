"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Coffee, Clock } from 'lucide-react';
import Link from 'next/link';

const Developer = () => {
  return (
    <section className="relative flex py-20 min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-emerald-50">
      <div className="mx-auto relative z-30 w-full max-w-2xl text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Code className="h-12 w-12 text-emerald-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Developer is Working
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            We are currently working on improving this page. Please check back soon for updates!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Code className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Coding</h3>
            <p className="text-slate-600 text-sm">Building amazing features</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="bg-sky-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Coffee className="h-6 w-6 text-sky-500" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Coffee Break</h3>
            <p className="text-slate-600 text-sm">Fueling creativity</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Coming Soon</h3>
            <p className="text-slate-600 text-sm">Exciting updates ahead</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-[url(/images/grain.png)] bg-cover bg-center opacity-30 mix-blend-soft-light z-20"></div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg width="2192" height="771" viewBox="0 0 2192 771" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.2" filter="url(#filter0_f_3740_75)">
            <path d="M199.999 258.919C199.999 86.6144 601.152 347.404 1096 347.404C1590.85 347.404 1992 86.6146 1992 258.919C1992 431.223 1590.85 570.904 1096 570.904C601.152 570.904 199.999 431.223 199.999 258.919Z" fill="#10B981" />
          </g>
          <defs>
            <filter id="filter0_f_3740_75" x="-0.000732422" y="0.0515137" width="2192" height="770.852" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_3740_75" />
            </filter>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Developer;