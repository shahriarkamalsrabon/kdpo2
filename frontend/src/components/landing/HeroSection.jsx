import React from 'react';
import { Link } from 'react-router-dom';
import { useTypedText } from '../../hooks/useAnimations';
import loggo from '../../assets/untitled.jpg';

const HeroSection = () => {
    useTypedText('typed-text', [
        'পরিচালক, ডিজিটাল পোস্ট অফিস',
        'উদ্যোক্তা, বাংলাদেশ ডাক বিভাগ',
        'প্রফেশনাল ডিজিটাল সার্ভিস প্রোভাইডার',
        'দক্ষ কম্পিউটার ট্রেইনার',
    ]);

    return (
        <>
            <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Hero Text */}
                    <div className="reveal-up">
                        <div className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-400 text-sm font-medium mb-6 backdrop-blur-sm shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2 animate-ping"></span>
                            বাংলাদেশ ডাক বিভাগ কর্তৃক অনুমোদিত
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
                            Md Jakirul  <span className="gradient-text-animated drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">Alam</span>
                        </h1>
                        <br />
                        <div className="text-xl lg:text-2xl text-gray-300 font-medium mb-6 h-10 flex items-center gap-2">
                            <span className="text-white font-tiro-bangla">আমি একজন </span>
                            <span id="typed-text" className="text-cyan-400 border-b-2 border-cyan-400"></span>
                            <span className="typed-cursor">|</span>
                        </div>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-lg border-l-4 border-violet-500 pl-4">
                            ডিজিটাল সেবা এবং আধুনিক প্রযুক্তিকে সাধারণ মানুষের দোরগোড়ায় পৌঁছে দেওয়াই আমার লক্ষ্য। কাজের সততা, দ্রুততা এবং গ্রাহক সন্তুষ্টি আমার প্রথম অগ্রাধিকার।
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/register" className="btn-cta-dark px-8 py-4 rounded-full text-white font-semibold flex items-center gap-3 text-lg">
                                <i className="fas fa-user-plus text-sm"></i> Apply for Admission
                            </Link>
                            
                            <a href="#services" className="px-8 py-4 rounded-full text-white font-semibold border-2 border-gray-600 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 flex items-center gap-3 text-lg group">
                                আমার সেবাসমূহ <i className="fas fa-arrow-right text-sm group-hover:translate-x-1 transition-transform"></i>
                            </a>
                            
                            
                        </div>
                    </div>

                    {/* Hero Image - Professional Style */}
                    <div className="flex justify-center relative reveal-zoom">
                        {/* Subtle Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
                        
                        {/* Main Image Container */}
                        <div className="relative group">
                            <img src={loggo} alt="Md Jakirul Alam"
                                className="w-[320px] h-[320px] lg:w-[480px] lg:h-[480px] object-cover rounded-2xl shadow-2xl border border-gray-700/50 group-hover:scale-105 transition-transform duration-500" />
                            
                            {/* Professional Stats Cards */}
                            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up delay-500">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-gray-800">10+</div>
                                    <div className="text-sm text-gray-600 font-medium">বছর অভিজ্ঞতা</div>
                                </div>
                            </div>
                            
                            <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up delay-700">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-gray-800">5000+</div>
                                    <div className="text-sm text-gray-600 font-medium">সন্তুষ্ট গ্রাহক</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center">
                    <span className="text-gray-400 text-sm mb-2 font-medium tracking-widest">SCROLL DOWN</span>
                    <i className="fas fa-chevron-down text-cyan-400"></i>
                </div>
            </section>

            {/* Partners Marquee */}
            <div className="py-6 border-y border-white/5 bg-white/5 backdrop-blur-md overflow-hidden flex relative">
                <div className="absolute left-0 top-0 w-24 h-full z-10" style={{ background: 'linear-gradient(to right, #060b19, transparent)' }}></div>
                <div className="absolute right-0 top-0 w-24 h-full z-10" style={{ background: 'linear-gradient(to left, #060b19, transparent)' }}></div>
                <div className="flex whitespace-nowrap animate-marquee items-center gap-16 px-8 text-gray-400 text-xl font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2 hover:text-cyan-400 transition-colors"><i className="fas fa-building-columns"></i> বাংলাদেশ ডাক বিভাগ</span>
                    <span className="flex items-center gap-2 hover:text-pink-500 transition-colors"><i className="fas fa-wallet"></i> বিকাশ (bKash)</span>
                    <span className="flex items-center gap-2 hover:text-orange-500 transition-colors"><i className="fas fa-mobile-screen"></i> নগদ (Nagad)</span>
                    <span className="flex items-center gap-2 hover:text-purple-500 transition-colors"><i className="fas fa-rocket"></i> রকেট (Rocket)</span>
                    <span className="flex items-center gap-2 hover:text-blue-500 transition-colors"><i className="fas fa-passport"></i> ই-পাসপোর্ট সেবা</span>
                    <span className="flex items-center gap-2 hover:text-green-500 transition-colors"><i className="fas fa-id-card"></i> এনআইডি (NID)</span>
                    <span className="flex items-center gap-2 hover:text-cyan-400 transition-colors"><i className="fas fa-file-contract"></i> জন্ম নিবন্ধন</span>
                    {/* Duplicate for infinite loop */}
                    <span className="flex items-center gap-2 hover:text-cyan-400 transition-colors"><i className="fas fa-building-columns"></i> বাংলাদেশ ডাক বিভাগ</span>
                    <span className="flex items-center gap-2 hover:text-pink-500 transition-colors"><i className="fas fa-wallet"></i> বিকাশ (bKash)</span>
                    <span className="flex items-center gap-2 hover:text-orange-500 transition-colors"><i className="fas fa-mobile-screen"></i> নগদ (Nagad)</span>
                    <span className="flex items-center gap-2 hover:text-purple-500 transition-colors"><i className="fas fa-rocket"></i> রকেট (Rocket)</span>
                </div>
            </div>
        </>
    );
};

export default HeroSection;
