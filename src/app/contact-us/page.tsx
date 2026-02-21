"use client";

import React from 'react';
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import ContactUs from '@/components/sections/contact-us';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden transition-colors duration-500 z-10 text-slate-900 dark:text-slate-100">
      <Header />
      <ContactUs />
      <Footer />
    </div>
  );
}