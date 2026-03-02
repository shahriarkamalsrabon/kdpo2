import React from 'react';

const skills = [
    { name: 'কম্পিউটার অপারেশন ও ট্রেইনিং', pct: 95, icon: 'fa-chalkboard-user', iconColor: 'text-cyan-400', pctColor: 'text-cyan-400', grad: 'from-cyan-400 to-blue-600' },
    { name: 'অনলাইন আবেদন ও ই-সার্ভিস', pct: 98, icon: 'fa-globe', iconColor: 'text-violet-400', pctColor: 'text-violet-400', grad: 'from-violet-500 to-pink-500' },
    { name: 'কাস্টমার সার্ভিস ও ম্যানেজমেন্ট', pct: 90, icon: 'fa-users', iconColor: 'text-green-400', pctColor: 'text-green-400', grad: 'from-green-400 to-emerald-600' },
    { name: 'প্রিন্টিং ও গ্রাফিক্স ডিজাইন বেসিক', pct: 85, icon: 'fa-palette', iconColor: 'text-orange-400', pctColor: 'text-orange-400', grad: 'from-orange-400 to-red-500' },
];

const AboutSection = () => (
    <section id="about" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 reveal-up">
                <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Who Am I</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">আমার <span className="gradient-text-animated">সম্পর্কে</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* About Text */}
                <div className="glass-card-dark p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group reveal-left">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all"></div>
                    <i className="fas fa-quote-left absolute -top-2 -left-2 text-8xl text-white/5 rotate-12"></i>
                    <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">উদ্যোক্তা ও পরিচালক</h3>
                    <div className="space-y-5 text-gray-300 leading-relaxed text-lg font-light">
                        <p>আমি <strong className="text-white font-semibold">মোঃ জাকিরুল আলম</strong>, একজন নিবেদিতপ্রাণ উদ্যোক্তা এবং <strong className="text-cyan-400">২০১৫ সালে প্রতিষ্ঠিত 'কাটাবওয়ালা ডিজিটাল পোস্ট অফিস'</strong>-এর পরিচালক। বাংলাদেশ ডাক বিভাগ কর্তৃক নিয়োগপ্রাপ্ত একজন গর্বিত উদ্যোক্তা হিসেবে আমি দীর্ঘ এক দশক ধরে মানুষের দোরগোড়ায় আধুনিক ডিজিটাল সেবা পৌঁছে দিচ্ছি।</p>
                        <p>আমার মূল লক্ষ্য হলো প্রযুক্তির মাধ্যমে মানুষের দৈনন্দিন কাজগুলোকে আরও সহজ ও দ্রুত করা। কম্পিউটার প্রশিক্ষণ থেকে শুরু করে মোবাইল ব্যাংকিং, এবং যেকোনো অনলাইন সেবায় আমি বিশ্বস্ততার সাথে কাজ করে যাচ্ছি।</p>
                    </div>
                    {/* Counters */}
                    <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-gray-700/50 pt-8">
                        <div className="text-center">
                            <h4 className="text-4xl font-black text-white mb-1"><span className="counter" data-target="5000">0</span>+</h4>
                            <p className="text-sm text-cyan-400 font-medium">সন্তুষ্ট গ্রাহক</p>
                        </div>
                        <div className="text-center">
                            <h4 className="text-4xl font-black text-white mb-1"><span className="counter" data-target="50">0</span>+</h4>
                            <p className="text-sm text-violet-400 font-medium">ডিজিটাল সার্ভিস</p>
                        </div>
                        <div className="text-center sm:col-span-1 col-span-2">
                            <h4 className="text-4xl font-black text-white mb-1"><span className="counter" data-target="6">0</span></h4>
                            <p className="text-sm text-pink-400 font-medium">অভিজ্ঞ স্টাফ</p>
                        </div>
                    </div>
                </div>
                {/* Skills */}
                <div className="space-y-8 reveal-right">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl"><i className="fas fa-bolt"></i></div>
                        <h3 className="text-3xl font-bold text-white">পেশাগত দক্ষতা</h3>
                    </div>
                    {skills.map((skill, i) => (
                        <div key={i} className="group">
                            <div className="flex justify-between text-base mb-2">
                                <span className="text-gray-200 font-semibold flex items-center gap-2">
                                    <i className={`fas ${skill.icon} ${skill.iconColor}`}></i> {skill.name}
                                </span>
                                <span className={`${skill.pctColor} font-bold group-hover:scale-110 transition-transform`}>{skill.pct}%</span>
                            </div>
                            <div className="w-full bg-gray-800/50 rounded-full h-3 border border-gray-700">
                                <div className={`bg-gradient-to-r ${skill.grad} h-full rounded-full skill-bar-shimmer`} style={{ width: `${skill.pct}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

export default AboutSection;
