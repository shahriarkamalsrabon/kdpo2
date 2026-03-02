import React from 'react';

const FooterSection = () => (
    <footer className="border-t border-white/10 bg-[#030610] pt-20 pb-8 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                {/* Branding */}
                <div className="lg:col-span-1">
                    <a href="#" className="text-3xl font-bold tracking-wider text-white flex items-center gap-2 mb-6">
                        <i className="fas fa-layer-group text-brand-400"></i> KDPO<span className="text-brand-400">.</span>
                    </a>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">প্রযুক্তির ছোঁয়ায় সাধারণ মানুষের জীবনকে সহজ করতে আমরা প্রতিজ্ঞাবদ্ধ। কাটাবওয়ালা ডিজিটাল পোস্ট অফিসে আপনাকে স্বাগতম।</p>
                </div>
                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xl border-b border-gray-800 pb-3 inline-block">Quick Links</h4>
                    <ul className="space-y-4 text-gray-400 font-medium text-base">
                        {[
                            { href: '#about', label: 'আমার সম্পর্কে' },
                            { href: '#services', label: 'সেবাসমূহ' },
                            { href: '#team', label: 'আমাদের টিম' },
                            { href: '#portfolio', label: 'কাজের গ্যালারি' },
                        ].map((l, i) => (
                            <li key={i}><a href={l.href} className="hover:text-brand-400 transition-colors flex items-center gap-2"><i className="fas fa-angle-right text-xs"></i> {l.label}</a></li>
                        ))}
                    </ul>
                </div>
                {/* Contact Info */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xl border-b border-gray-800 pb-3 inline-block">Contact Info</h4>
                    <ul className="space-y-4 text-gray-400 text-base">
                        <li className="flex items-start gap-3"><i className="fas fa-location-dot mt-1 text-brand-400"></i> কাটাবওয়ালা, আপনার উপজেলা, বাংলাদেশ</li>
                        <li className="flex items-center gap-3"><i className="fas fa-phone mt-1 text-brand-purple"></i> +880 1XXX-XXXXXX</li>
                        <li className="flex items-center gap-3"><i className="fas fa-envelope mt-1 text-brand-pink"></i> info@example.com</li>
                    </ul>
                </div>
                {/* Newsletter */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xl border-b border-gray-800 pb-3 inline-block">Newsletter</h4>
                    <p className="text-gray-400 text-base mb-4">আমাদের নতুন সেবার সকল আপডেট পেতে সাবস্ক্রাইব করুন।</p>
                    <form className="flex" onSubmit={(e) => { e.preventDefault(); alert('Subscribed Successfully!'); }}>
                        <input type="email" required placeholder="Email Address" className="bg-gray-800/50 border border-gray-700 rounded-l-xl px-5 py-3 w-full text-white focus:outline-none focus:border-brand-400 transition-colors" />
                        <button type="submit" className="bg-gradient-to-r from-brand-500 to-brand-600 hover:to-brand-400 px-6 py-3 rounded-r-xl text-white font-bold transition-all">
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>
            <div className="border-t border-gray-800/80 pt-8 flex flex-col md:flex-row justify-between items-center text-center">
                <p className="text-gray-500 text-base font-medium mb-4 md:mb-0">
                    © {new Date().getFullYear()} Md Jakirul Alam. All rights reserved.
                </p>
                <div className="flex space-x-6 text-base text-gray-500 font-medium">
                    <a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
);

export default FooterSection;
