'use client';

import { motion } from 'framer-motion';
import { 
  FiHelpCircle, 
  FiChevronDown, 
  FiChevronUp,
  FiCamera,
  FiImage,
  FiDownload,
  FiCreditCard,
  FiMail,
  FiMessageCircle
} from 'react-icons/fi';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'How do I transform my product photos?',
    answer: 'Simply upload a clean photo of your product in the Studio, choose a style (Luxury, Nature, or Minimalist), and click "Transform". Your high-quality commercial image will be ready in seconds!',
  },
  {
    question: 'What image formats are supported?',
    answer: 'We support all common image formats including JPG, PNG, and WebP. For best results, use high-resolution images (at least 1024x1024 pixels).',
  },
  {
    question: 'How many credits do I need?',
    answer: 'Each image transformation costs 1 credit. You can purchase credits in packs: Starter Pack (20 credits for $19) or Pro Pack (100 credits for $49).',
  },
  {
    question: 'What is Premium membership?',
    answer: 'Premium members get watermark-free downloads and priority processing. You automatically become Premium when you purchase any credit pack.',
  },
  {
    question: 'Can I use the images commercially?',
    answer: 'Yes! All images generated through Vision Studio AI are yours to use for commercial purposes, including marketing, e-commerce, and advertising.',
  },
  {
    question: 'What if I\'m not satisfied with the result?',
    answer: 'Our AI agent automatically monitors quality and will refund credits if an image doesn\'t meet our standards. You can also request a refund through our support team.',
  },
  {
    question: 'How long does processing take?',
    answer: 'Most images are processed in 10-30 seconds. Upscaled images may take up to 60 seconds. You\'ll see real-time progress in the Studio.',
  },
  {
    question: 'Where are my processed images stored?',
    answer: 'All your processed images are saved in your Gallery. You can download them anytime, and Premium members get watermark-free versions.',
  },
];

const steps = [
  {
    icon: FiCamera,
    title: 'Upload Your Photo',
    description: 'Take or upload a high-quality photo of your product. Make sure the product is well-lit and in focus.',
  },
  {
    icon: FiImage,
    title: 'Choose a Style',
    description: 'Select from Luxury (marble backgrounds), Nature (forest environments), or Minimalist (clean pastels).',
  },
  {
    icon: FiDownload,
    title: 'Download & Use',
    description: 'Get your commercial-ready image instantly. Premium members get watermark-free downloads.',
  },
];

export default function HelpPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-50 mb-2">Help & FAQ</h1>
        <p className="text-slate-400">Everything you need to know about Vision Studio AI</p>
      </div>

      {/* Quick Start Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center">
            <FiHelpCircle className="w-5 h-5 text-amber-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-50">Quick Start Guide</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-semibold text-slate-50 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center">
            <FiMessageCircle className="w-5 h-5 text-blue-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-50">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFAQ === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/70 transition"
                >
                  <span className="font-semibold text-slate-50 pr-4">{faq.question}</span>
                  {isOpen ? (
                    <FiChevronUp className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Contact Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center">
            <FiMail className="w-5 h-5 text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-50">Still Need Help?</h2>
        </div>
        <p className="text-slate-400 mb-6">
          Our support team is here to help. Reach out if you have any questions or need assistance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="mailto:support@visionstudio.ai"
            className="luxury-gradient text-slate-950 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            <FiMail className="w-4 h-4" />
            Email Support
          </a>
          <a
            href="/dashboard/billing"
            className="px-6 py-3 rounded-xl font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition flex items-center justify-center gap-2"
          >
            <FiCreditCard className="w-4 h-4" />
            Purchase Credits
          </a>
        </div>
      </motion.div>
    </div>
  );
}
