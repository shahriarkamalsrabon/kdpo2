import React from 'react';

const VisionSection = () => (
    <section className="py-32 px-6 relative bg-cover bg-fixed bg-center overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1920&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-[#060b19]/90 backdrop-blur-sm"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center glass-card-dark p-12 rounded-[3rem] reveal-zoom">
            <div className="w-24 h-24 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-8 animate-pulse">
                <i className="fas fa-handshake text-5xl text-cyan-400" style={{ filter: 'drop-shadow(0 0 15px rgba(34,211,238,0.8))' }}></i>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                "প্রকৃত সেবা মানে শুধু কাজ শেষ করা নয়;<br />বরং <span className="gradient-text-animated">সন্তুষ্টি নিশ্চিত করা</span>।"
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-10 italic font-light border-l-4 border-r-4 border-cyan-500/50 px-6">
                আমার কাজের মূলনীতি অত্যন্ত পরিষ্কার— যতক্ষণ না আমি গ্রাহকের সমস্যাকে নিজের দায়িত্ব ও নিজের সমস্যার মতো গুরুত্ব দিচ্ছি, ততক্ষণ সেটিকে সমাধান হয়েছে বলে মনে করি না। সততা, দায়বদ্ধতা ও আন্তরিকতাই আমার আসল পরিচয়।
            </p>
            <div className="inline-flex items-center justify-center px-10 py-4 rounded-full shadow-[0_10px_30px_rgba(139,92,246,0.3)] hover:scale-105 transition-transform cursor-pointer" style={{ background: 'linear-gradient(to right, #0891b2, #8b5cf6)' }}>
                <span className="text-white font-black mr-3 text-2xl">100%</span>
                <span className="text-white text-sm uppercase tracking-widest font-semibold border-l border-white/30 pl-3">Client Satisfaction Guaranteed</span>
            </div>
        </div>
    </section>
);

export default VisionSection;
