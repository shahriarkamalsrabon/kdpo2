import React from 'react';

const GallerySection = () => (
    <section id="portfolio" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 reveal-up">
                <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Our Workspace</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">কাজের <span className="gradient-text-animated">গ্যালারি</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="group relative rounded-[2rem] overflow-hidden cursor-pointer h-72 border border-white/10 reveal-zoom" style={{ transitionDelay: '100ms' }}>
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop" alt="অফিস পরিবেশ" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060b19] via-[#060b19]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h4 className="text-white font-bold text-2xl mb-1">অফিস পরিবেশ</h4>
                            <p className="text-cyan-400 text-sm font-medium">ডিজিটাল পোস্ট অফিস</p>
                        </div>
                    </div>
                </div>
                <div className="group relative rounded-[2rem] overflow-hidden cursor-pointer h-72 border border-white/10 reveal-zoom" style={{ transitionDelay: '200ms' }}>
                    <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop" alt="কম্পিউটার ল্যাব" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060b19] via-[#060b19]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h4 className="text-white font-bold text-2xl mb-1">কম্পিউটার ল্যাব</h4>
                            <p className="text-cyan-400 text-sm font-medium">প্রশিক্ষণ কার্যক্রম</p>
                        </div>
                    </div>
                </div>
                <div className="group relative rounded-[2rem] overflow-hidden cursor-pointer h-72 border border-white/10 reveal-zoom" style={{ transitionDelay: '300ms' }}>
                    <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop" alt="কাস্টমার সার্ভিস" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060b19] via-[#060b19]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h4 className="text-white font-bold text-2xl mb-1">কাস্টমার সার্ভিস</h4>
                            <p className="text-cyan-400 text-sm font-medium">গ্রাহক সেবা প্রদান</p>
                        </div>
                    </div>
                </div>
                <div className="group relative rounded-[2rem] overflow-hidden cursor-pointer h-72 border border-white/10 md:col-span-2 lg:col-span-2 reveal-zoom" style={{ transitionDelay: '400ms' }}>
                    <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1200&auto=format&fit=crop" alt="অনলাইন সেবা" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060b19] via-[#060b19]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h4 className="text-white font-bold text-2xl mb-1">অনলাইন ডিজিটাল সেবাসমূহ</h4>
                            <p className="text-cyan-400 text-sm font-medium">সরকারি ও বেসরকারি সকল ই-সার্ভিস</p>
                        </div>
                    </div>
                </div>
                <div className="group relative rounded-[2rem] overflow-hidden cursor-pointer h-72 border border-white/10 reveal-zoom" style={{ transitionDelay: '500ms' }}>
                    <img src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=600&auto=format&fit=crop" alt="প্রিন্টিং সার্ভিস" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060b19] via-[#060b19]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h4 className="text-white font-bold text-2xl mb-1">প্রিন্টিং সার্ভিস</h4>
                            <p className="text-cyan-400 text-sm font-medium">কালার ও লেজার প্রিন্ট</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default GallerySection;
