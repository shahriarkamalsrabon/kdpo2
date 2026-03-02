import React from 'react';

const ContactSection = () => (
    <section id="contact" className="py-24 px-6 relative bg-gradient-to-b from-transparent to-[#030610]">
        {/* CTA Banner */}
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-brand-500 to-brand-purple rounded-[3rem] p-10 md:p-14 mb-24 flex flex-col md:flex-row items-center justify-between shadow-[0_20px_50px_rgba(139,92,246,0.3)] relative overflow-hidden reveal-zoom">
            <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-white/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[-50px] left-[-50px] w-48 h-48 bg-black/20 rounded-full blur-2xl"></div>
            <div className="text-center md:text-left mb-8 md:mb-0 relative z-10">
                <h3 className="text-3xl md:text-5xl font-black text-white mb-4">যেকোনো ডিজিটাল সেবার প্রয়োজন?</h3>
                <p className="text-white/90 text-xl font-medium">আজই যোগাযোগ করুন এবং দ্রুততম সময়ে উন্নত সেবা গ্রহণ করুন।</p>
            </div>
            <a href="tel:+8801912758456" className="bg-white text-gray-900 px-10 py-5 rounded-full font-black text-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-3 relative z-10">
                <i className="fas fa-phone-alt text-brand-purple"></i> কল করুন
            </a>
        </div>

        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 reveal-up">
                <span className="text-brand-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Get In Touch</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">যোগাযোগ <span className="gradient-text-animated">করুন</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-brand-400 to-brand-purple mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                {/* Info */}
                <div className="lg:col-span-2 space-y-6 reveal-left">
                    <h3 className="text-3xl font-bold text-white mb-8">অফিসের ঠিকানা ও তথ্য</h3>
                    {[
                        { icon: 'fa-map-marker-alt', title: 'অফিসের ঠিকানা', detail: 'কাটাবওয়ালা ডিজিটাল পোস্ট অফিস\nআপনার উপজেলা, আপনার জেলা, বাংলাদেশ', color: 'brand-400', hoverBorder: 'hover:border-brand-400' },
                        { icon: 'fa-envelope', title: 'ইমেইল ঠিকানা', detail: 'jakirul.alam@example.com', color: 'brand-purple', hoverBorder: 'hover:border-brand-purple' },
                        { icon: 'fa-whatsapp fab', title: 'হোয়াটসঅ্যাপ / ফোন', detail: '+880 1XXX-XXXXXX', color: 'green-400', hoverBorder: 'hover:border-green-400' },
                    ].map((c, i) => (
                        <div key={i} className={`glass-card-dark p-6 rounded-[1.5rem] flex items-center space-x-6 ${c.hoverBorder} group`}>
                            <div className={`w-16 h-16 bg-${c.color}/10 text-${c.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-${c.color} group-hover:text-white transition-all shadow-lg border border-${c.color}/20`}>
                                <i className={c.icon.includes('fab') ? c.icon : `fas ${c.icon}`}></i>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-xl">{c.title}</h4>
                                <p className="text-gray-400 mt-2 text-sm leading-relaxed whitespace-pre-line">{c.detail}</p>
                            </div>
                        </div>
                    ))}
                    {/* Social */}
                    <div className="pt-8">
                        <h4 className="text-white font-bold text-lg mb-6">সামাজিক যোগাযোগ মাধ্যম</h4>
                        <div className="flex space-x-4">
                            {[
                                { icon: 'fab fa-facebook-f', bg: 'hover:bg-blue-600' },
                                { icon: 'fab fa-twitter', bg: 'hover:bg-blue-400' },
                                { icon: 'fab fa-instagram', bg: 'hover:bg-pink-600' },
                                { icon: 'fab fa-linkedin-in', bg: 'hover:bg-blue-700' },
                            ].map((s, i) => (
                                <a key={i} href="#" className={`w-14 h-14 rounded-full glass-card-dark flex items-center justify-center text-gray-300 hover:text-white ${s.bg} transition-all text-xl hover:-translate-y-2`}>
                                    <i className={s.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Form */}
                <div className="lg:col-span-3 glass-card-dark p-10 md:p-12 rounded-[2.5rem] reveal-right">
                    <h3 className="text-3xl font-bold text-white mb-8">মেসেজ পাঠান</h3>
                    <form onSubmit={(e) => { e.preventDefault(); alert('ধন্যবাদ! আপনার মেসেজটি সফলভাবে পাঠানো হয়েছে।'); }} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div><label className="block text-sm font-bold text-gray-300 mb-3 ml-1">আপনার নাম</label><input type="text" required className="w-full bg-black/20 border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all backdrop-blur-sm" placeholder="Full Name" /></div>
                            <div><label className="block text-sm font-bold text-gray-300 mb-3 ml-1">ফোন নাম্বার</label><input type="text" required className="w-full bg-black/20 border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all backdrop-blur-sm" placeholder="Phone Number" /></div>
                        </div>
                        <div><label className="block text-sm font-bold text-gray-300 mb-3 ml-1">বিষয় (Subject)</label><input type="text" required className="w-full bg-black/20 border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink transition-all backdrop-blur-sm" placeholder="What is this regarding?" /></div>
                        <div><label className="block text-sm font-bold text-gray-300 mb-3 ml-1">বিস্তারিত মেসেজ</label><textarea rows="5" required className="w-full bg-black/20 border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all backdrop-blur-sm resize-none" placeholder="Write your complete message here..."></textarea></div>
                        <button type="submit" className="w-full btn-cta-dark py-5 rounded-2xl text-white font-bold text-xl flex justify-center items-center space-x-3 mt-4">
                            <span>মেসেজ সেন্ড করুন</span> <i className="fas fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
);

export default ContactSection;
