import React from 'react';

const ResumeSection = () => (
    <section id="resume" className="py-24 px-6" style={{ backgroundColor: '#060b19' }}>
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20 reveal-up">
                <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-2 block">My Journey</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">আমার <span className="gradient-text-animated">অভিজ্ঞতা ও শিক্ষা</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {/* Experience */}
                <div className="reveal-up" style={{ transitionDelay: '100ms' }}>
                    <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
                        <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400"><i className="fas fa-briefcase"></i></div> কাজের অভিজ্ঞতা
                    </h3>
                    <div className="border-l-2 border-gray-700/50 ml-6 pl-10 space-y-12">
                        <div className="relative timeline-dot group">
                            <span className="text-xs font-bold px-4 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-full inline-block mb-3 border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.2)]">২০১৫ - বর্তমান</span>
                            <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">পরিচালক ও উদ্যোক্তা</h4>
                            <p className="text-gray-400 text-base font-medium mt-1 mb-2">কাটাবওয়ালা ডিজিটাল পোস্ট অফিস</p>
                            <p className="text-gray-500 text-sm leading-relaxed">ডাক বিভাগের ডিজিটাল সেবাকে প্রত্যন্ত অঞ্চলে পৌঁছে দেওয়া এবং সম্পূর্ণ অফিস ও টিম সাফল্যের সাথে পরিচালনা করা।</p>
                        </div>
                        <div className="relative timeline-dot group">
                            <span className="text-xs font-bold px-4 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-full inline-block mb-3 border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.2)]">২০১৫ - বর্তমান</span>
                            <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">কম্পিউটার প্রশিক্ষক</h4>
                            <p className="text-gray-400 text-base font-medium mt-1 mb-2">নিজস্ব ট্রেনিং সেন্টার</p>
                            <p className="text-gray-500 text-sm leading-relaxed">শত শত ছাত্র-ছাত্রীকে বেসিক থেকে অ্যাডভান্সড কম্পিউটার, ইন্টারনেট ব্যবহার ও ফ্রিল্যান্সিং বেসিক প্রশিক্ষণ প্রদান।</p>
                        </div>
                    </div>
                </div>
                {/* Education */}
                <div className="reveal-up" style={{ transitionDelay: '200ms' }}>
                    <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
                        <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center text-violet-400"><i className="fas fa-graduation-cap"></i></div> শিক্ষাগত যোগ্যতা
                    </h3>
                    <div className="border-l-2 border-gray-700/50 ml-6 pl-10 space-y-12">
                        <div className="relative timeline-dot group">
                            <span className="text-xs font-bold px-4 py-1.5 bg-violet-500/20 text-violet-400 rounded-full inline-block mb-3 border border-violet-500/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]">স্নাতক</span>
                            <h4 className="text-2xl font-bold text-white group-hover:text-violet-400 transition-colors">BSc (Honours) in Zoology</h4>
                            <p className="text-gray-400 text-base font-medium mt-1 mb-2">জাতীয় বিশ্ববিদ্যালয়, বাংলাদেশ</p>
                            <p className="text-gray-500 text-sm leading-relaxed">প্রাণিবিদ্যা বিষয়ে সম্মানসহ স্নাতক ডিগ্রি অত্যন্ত কৃতিত্বের সাথে অর্জন।</p>
                        </div>
                        <div className="relative timeline-dot group">
                            <span className="text-xs font-bold px-4 py-1.5 bg-violet-500/20 text-violet-400 rounded-full inline-block mb-3 border border-violet-500/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]">ডিপ্লোমা</span>
                            <h4 className="text-2xl font-bold text-white group-hover:text-violet-400 transition-colors">Diploma in Homeopathy</h4>
                            <p className="text-gray-400 text-base font-medium mt-1 mb-2">বাংলাদেশ হোমিওপ্যাথিক বোর্ড</p>
                            <p className="text-gray-500 text-sm leading-relaxed">মেডিকেল সায়েন্স এবং হোমিওপ্যাথিক চিকিৎসার ওপর বিশেষ ডিপ্লোমা সম্পন্ন।</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default ResumeSection;
