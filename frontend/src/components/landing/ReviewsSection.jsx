import React from 'react';

const ReviewsSection = () => (
    <section id="reviews" className="py-24 px-6 relative overflow-hidden bg-gradient-to-t from-[#0a1128] to-transparent">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 reveal-up">
                <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Testimonials</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">গ্রাহকদের <span className="gradient-text-animated">মতামত</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Review 1 */}
                <div className="glass-card-dark p-10 rounded-[2.5rem] flex flex-col justify-between group reveal-up" style={{ transitionDelay: '100ms' }}>
                    <div>
                        <i className="fas fa-quote-right text-4xl text-cyan-400/20 mb-4 block"></i>
                        <div className="flex text-yellow-400 text-sm mb-6 gap-1">
                            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                        </div>
                        <p className="text-gray-300 text-lg italic mb-8 leading-relaxed group-hover:text-white transition-colors">"জাকিরুল ভাই অত্যন্ত আন্তরিক। উনার ডিজিটাল পোস্ট অফিস থেকে আমি আমার চাকুরির সকল আবেদন করে থাকি। কাজগুলো খুব নিখুঁতভাবে করে দেন এবং উনার ব্যবহার খুব ভালো।"</p>
                    </div>
                    <div className="flex items-center gap-4 border-t border-gray-700/50 pt-6">
                        <div className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-lg">R</div>
                        <div>
                            <h4 className="text-white font-bold text-lg">রাকিব হাসান</h4>
                            <p className="text-cyan-400 text-sm">নিয়মিত গ্রাহক</p>
                        </div>
                    </div>
                </div>
                {/* Review 2 */}
                <div className="glass-card-dark p-10 rounded-[2.5rem] flex flex-col justify-between group reveal-up" style={{ transitionDelay: '200ms' }}>
                    <div>
                        <i className="fas fa-quote-right text-4xl text-violet-400/20 mb-4 block"></i>
                        <div className="flex text-yellow-400 text-sm mb-6 gap-1">
                            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                        </div>
                        <p className="text-gray-300 text-lg italic mb-8 leading-relaxed group-hover:text-white transition-colors">"কম্পিউটার প্রশিক্ষণে উনার প্রতিষ্ঠান এলাকার সেরা। আমি এখান থেকে বেসিক কোর্স করে এখন নিজেই ফ্রিল্যান্সিং এর কাজ শুরু করেছি। উনার গাইডলাইন অসাধারণ।"</p>
                    </div>
                    <div className="flex items-center gap-4 border-t border-gray-700/50 pt-6">
                        <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-lg">M</div>
                        <div>
                            <h4 className="text-white font-bold text-lg">মিনহাজুল ইসলাম</h4>
                            <p className="text-violet-400 text-sm">প্রাক্তন ছাত্র</p>
                        </div>
                    </div>
                </div>
                {/* Review 3 */}
                <div className="glass-card-dark p-10 rounded-[2.5rem] flex flex-col justify-between group reveal-up" style={{ transitionDelay: '300ms' }}>
                    <div>
                        <i className="fas fa-quote-right text-4xl text-pink-400/20 mb-4 block"></i>
                        <div className="flex text-yellow-400 text-sm mb-6 gap-1">
                            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
                        </div>
                        <p className="text-gray-300 text-lg italic mb-8 leading-relaxed group-hover:text-white transition-colors">"মোবাইল ব্যাংকিং এবং বিদ্যুৎ বিল দেওয়ার জন্য আমি সবসময় এখানেই আসি। উনার সার্ভিস খুব ফাস্ট এবং নির্ভরযোগ্য। কোনো প্রকার ঝামেলা ছাড়াই কাজ হয়ে যায়।"</p>
                    </div>
                    <div className="flex items-center gap-4 border-t border-gray-700/50 pt-6">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-lg">S</div>
                        <div>
                            <h4 className="text-white font-bold text-lg">শামসুদ্দিন আহমেদ</h4>
                            <p className="text-pink-400 text-sm">স্থানীয় ব্যবসায়ী</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default ReviewsSection;
