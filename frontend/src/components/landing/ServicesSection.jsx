import React from 'react';

const ServicesSection = () => (
    <section id="services" className="py-24 px-6 relative bg-gradient-to-b from-transparent to-[#0a1128]">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 reveal-up">
                <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-2 block">What We Do</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">আমার <span className="gradient-text-animated">সেবাসমূহ</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full mb-6"></div>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">ডিজিটাল বাংলাদেশের স্বপ্ন পূরণে সর্বাধুনিক এবং নির্ভরযোগ্য প্রযুক্তি সেবা আমরা আপনাদের দোরগোড়ায় পৌঁছে দিচ্ছি।</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Service 1 */}
                <div className="glass-card-dark p-10 rounded-[2rem] group reveal-up" style={{ transitionDelay: '100ms' }}>
                    <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 transform group-hover:-translate-y-3 group-hover:rotate-6 group-hover:shadow-[0_10px_30px_rgba(34,211,238,0.5)] transition-all duration-300">
                        <i className="fas fa-laptop-code"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">কম্পিউটার প্রশিক্ষণ</h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">অফিস অ্যাপ্লিকেশন, ইন্টারনেট ব্রাউজিং এবং বেসিক হার্ডওয়্যার মেইনটেন্যান্স এর মানসম্মত প্রশিক্ষণ প্রদান করা হয়।</p>
                    <a href="#contact" className="inline-flex items-center text-cyan-400 font-bold hover:text-white transition-colors group/link">
                        বিস্তারিত জানুন <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                    </a>
                </div>
                {/* Service 2 */}
                <div className="glass-card-dark p-10 rounded-[2rem] group reveal-up" style={{ transitionDelay: '200ms' }}>
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 transform group-hover:-translate-y-3 group-hover:rotate-6 group-hover:shadow-[0_10px_30px_rgba(139,92,246,0.5)] transition-all duration-300">
                        <i className="fas fa-money-bill-transfer"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-violet-400 transition-colors">মোবাইল ব্যাংকিং</h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">বিকাশ, নগদ, রকেট সহ সকল প্রকার মোবাইল ব্যাংকিং এবং ডাকঘর সঞ্চয় ব্যাংকের লেনদেন সেবা অত্যন্ত নিরাপদে সম্পন্ন করা হয়।</p>
                    <a href="#contact" className="inline-flex items-center text-violet-400 font-bold hover:text-white transition-colors group/link">
                        বিস্তারিত জানুন <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                    </a>
                </div>
                {/* Service 3 */}
                <div className="glass-card-dark p-10 rounded-[2rem] group reveal-up" style={{ transitionDelay: '300ms' }}>
                    <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-red-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 transform group-hover:-translate-y-3 group-hover:rotate-6 group-hover:shadow-[0_10px_30px_rgba(236,72,153,0.5)] transition-all duration-300">
                        <i className="fas fa-print"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-pink-400 transition-colors">প্রিন্টিং ও স্ক্যানিং</h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">উচ্চমানের লেজার ও কালার প্রিন্ট, ফটোকপি, পাসপোর্ট সাইজ ছবি তৈরি এবং ডকুমেন্টস লেমিনেশন দ্রুততম সময়ে করা হয়।</p>
                    <a href="#contact" className="inline-flex items-center text-pink-400 font-bold hover:text-white transition-colors group/link">
                        বিস্তারিত জানুন <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                    </a>
                </div>
                {/* Service 4 */}
                <div className="glass-card-dark p-10 rounded-[2rem] group reveal-up" style={{ transitionDelay: '400ms' }}>
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 transform group-hover:-translate-y-3 group-hover:rotate-6 group-hover:shadow-[0_10px_30px_rgba(52,211,153,0.5)] transition-all duration-300">
                        <i className="fas fa-globe"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">অনলাইন আবেদন</h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">চাকরির আবেদন, বিশ্ববিদ্যালয় ভর্তি, পাসপোর্ট, জন্ম নিবন্ধন সহ যাবতীয় সরকারি-বেসরকারি অনলাইন কাজ নির্ভুলভাবে করা হয়।</p>
                    <a href="#contact" className="inline-flex items-center text-emerald-400 font-bold hover:text-white transition-colors group/link">
                        বিস্তারিত জানুন <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                    </a>
                </div>
                {/* Service 5 */}
                <div className="glass-card-dark p-10 rounded-[2rem] group reveal-up" style={{ transitionDelay: '500ms' }}>
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 transform group-hover:-translate-y-3 group-hover:rotate-6 group-hover:shadow-[0_10px_30px_rgba(251,146,60,0.5)] transition-all duration-300">
                        <i className="fas fa-file-invoice-dollar"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">বিল পে ও ফি জমাদান</h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">বিদ্যুৎ বিল, গ্যাস বিল, ইন্টারনেট বিল এবং সকল প্রকার পরীক্ষার ফি বা চালান নিরাপদে অনলাইনে জমাদান করা হয়।</p>
                    <a href="#contact" className="inline-flex items-center text-orange-400 font-bold hover:text-white transition-colors group/link">
                        বিস্তারিত জানুন <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                    </a>
                </div>
                {/* Service 6 */}
                <div className="glass-card-dark p-10 rounded-[2rem] group reveal-up" style={{ transitionDelay: '600ms' }}>
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-700 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 transform group-hover:-translate-y-3 group-hover:rotate-6 group-hover:shadow-[0_10px_30px_rgba(96,165,250,0.5)] transition-all duration-300">
                        <i className="fas fa-plane-departure"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">টিকেট ও ভিসা প্রসেসিং</h3>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">বাস, ট্রেন ও বিমানের ই-টিকেট বুকিং এবং সাধারণ ভিসা প্রসেসিং ও তথ্য সহায়তায় নির্ভরযোগ্য সেবা প্রদান করা হয়।</p>
                    <a href="#contact" className="inline-flex items-center text-blue-400 font-bold hover:text-white transition-colors group/link">
                        বিস্তারিত জানুন <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>
);

export default ServicesSection;
