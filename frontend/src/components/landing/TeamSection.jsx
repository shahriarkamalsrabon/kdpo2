import React, { useState, useEffect } from 'react';

const TeamSection = () => {
    const [selectedMember, setSelectedMember] = useState(null);

    useEffect(() => {
        if (selectedMember) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedMember]);

    const teamMembers = [
        {
            id: 1,
            name: "মোঃ আব্দুর রহমান",
            position: "ম্যানেজার",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop",
            description: "অফিসের যাবতীয় কার্যাবলী তদারকি এবং গ্রাহকদের সাথে সার্বিক যোগাযোগ রক্ষা করেন।",
            color: "cyan",
            experience: "১২ বছর",
            education: "বিবিএ, ঢাকা বিশ্ববিদ্যালয়",
            skills: ["ম্যানেজমেন্ট", "কাস্টমার রিলেশন", "টিম লিডারশিপ"],
            phone: "০১৭১২৩৪৫৬৭৮",
            email: "rahman@kdpo.com"
        },
        {
            id: 2,
            name: "নাসরিন আক্তার",
            position: "সিনিয়র কম্পিউটার অপারেটর",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop",
            description: "চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী। চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী। চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী। চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী।চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী।চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী।চাকরির আবেদন, ডাটা এন্ট্রি এবং যাবতীয় অনলাইন ফরম পূরণে অত্যন্ত পারদর্শী।",
            color: "violet",
            experience: "৮ বছর",
            education: "কম্পিউটার সায়েন্স ডিপ্লোমা",
            skills: ["ডাটা এন্ট্রি", "অনলাইন ফরম", "MS Office"],
            phone: "০১৮১২৩৪৫৬৭৮",
            email: "nasrin@kdpo.com"
        },
        {
            id: 3,
            name: "সাকিবুল হাসান",
            position: "গ্রাফিক্স ও প্রিন্টিং ইনচার্জ",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&auto=format&fit=crop",
            description: "ছবি এডিটিং, লেমিনেটিং এবং উন্নতমানের প্রিন্টিং সেবা প্রদানে দক্ষ।",
            color: "pink",
            experience: "৬ বছর",
            education: "গ্রাফিক ডিজাইন কোর্স",
            skills: ["ফটোশপ", "প্রিন্টিং", "গ্রাফিক ডিজাইন"],
            phone: "০১৯১২৩৪৫৬৭৮",
            email: "sakib@kdpo.com"
        },
        {
            id: 4,
            name: "রফিকুল ইসলাম",
            position: "মোবাইল ব্যাংকিং অফিসার",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
            description: "বিকাশ, নগদ, রকেট লেনদেন এবং বিল পরিশোধের দায়িত্ব অত্যন্ত বিশ্বস্ততার সাথে পালন করেন।",
            color: "emerald",
            experience: "৫ বছর",
            education: "বিজনেস স্টাডিজ",
            skills: ["মোবাইল ব্যাংকিং", "বিল পেমেন্ট", "ক্যাশ ম্যানেজমেন্ট"],
            phone: "০১৬১২৩৪৫৬৭৮",
            email: "rafiq@kdpo.com"
        },
        {
            id: 5,
            name: "ফাতেমা জোহরা",
            position: "কাস্টমার সাপোর্ট",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
            description: "গ্রাহকদের যেকোনো প্রশ্নের উত্তর দেওয়া এবং সেবার তথ্য প্রদানে সদা প্রস্তুত।",
            color: "orange",
            experience: "৪ বছর",
            education: "বাংলা অনার্স",
            skills: ["কমিউনিকেশন", "কাস্টমার সার্ভিস", "প্রবলেম সলভিং"],
            phone: "০১৫১২৩৪৫৬৭৮",
            email: "fatema@kdpo.com"
        },
        {
            id: 6,
            name: "ইমরান মাহমুদ",
            position: "সহকারী ট্রেইনার",
            image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=256&auto=format&fit=crop",
            description: "কম্পিউটার প্রশিক্ষণ কোর্সে শিক্ষার্থীদের হাতে-কলমে শেখানোর কাজে সহায়তা করেন।",
            color: "blue",
            experience: "৩ বছর",
            education: "কম্পিউটার সায়েন্স",
            skills: ["কম্পিউটার ট্রেনিং", "MS Office", "ইন্টারনেট"],
            phone: "০১৪১২৩৪৫৬৭৮",
            email: "imran@kdpo.com"
        }
    ];

    return (
        <section id="team" className="py-24 px-6 relative border-y border-white/5" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')", backgroundAttachment: 'fixed' }}>
            <div className="absolute inset-0 bg-[#060b19]/95 z-0"></div>
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20 reveal-up">
                    <span className="text-violet-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Our Dedicated Team</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">আমাদের <span className="gradient-text-animated">টিম মেম্বার</span></h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-violet-500 to-pink-500 mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">আপনাদের নিরবচ্ছিন্ন সেবা প্রদানের জন্য আমাদের রয়েছে দক্ষ ও অভিজ্ঞ একদল কর্মী বাহিনী।</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {teamMembers.map((member, index) => (
                        <div key={member.id} className="glass-card-dark p-8 rounded-[2rem] text-center group reveal-up cursor-pointer h-[420px] flex flex-col" 
                             style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                             onClick={() => setSelectedMember(member)}>
                            <div className={`w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-4 border-gray-800 group-hover:border-${member.color}-400 transition-colors duration-500 shadow-xl relative`}>
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <h3 className={`text-2xl font-bold text-white mb-1 group-hover:text-${member.color}-400 transition-colors`}>{member.name}</h3>
                            <p className={`text-${member.color}-400 text-sm font-bold uppercase tracking-wide mb-4 bg-${member.color}-400/10 inline-block px-3 py-1 rounded-full`}>{member.position}</p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1 line-clamp-4">{member.description}</p>
                            <button className="text-cyan-400 text-sm font-semibold hover:text-white transition-colors flex items-center gap-2 mx-auto mt-auto">
                                বিস্তারিত দেখুন <i className="fas fa-arrow-right"></i>
                            </button>
                        </div>
                    ))}
                </div>

                {/* Team Member Modal */}
                {selectedMember && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-20 overflow-y-auto" onClick={() => setSelectedMember(null)}>
                        <div className="glass-card-dark max-w-2xl w-full my-8 rounded-3xl p-8" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between items-start mb-6">
                                <h2 className="text-3xl font-bold text-white">টিম মেম্বার বিস্তারিত</h2>
                                <button onClick={() => setSelectedMember(null)} className="text-gray-400 hover:text-white text-2xl">
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                            
                            <div className="flex flex-col md:flex-row gap-8">
                                <div className="md:w-1/3">
                                    <div className={`w-48 h-48 mx-auto rounded-2xl overflow-hidden border-4 border-${selectedMember.color}-400 shadow-xl`}>
                                        <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                                
                                <div className="md:w-2/3 space-y-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{selectedMember.name}</h3>
                                        <p className={`text-${selectedMember.color}-400 text-lg font-semibold mb-4`}>{selectedMember.position}</p>
                                        <p className="text-gray-300 leading-relaxed">{selectedMember.description}</p>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="glass-card-dark p-4 rounded-xl">
                                            <h4 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
                                                <i className="fas fa-clock"></i> অভিজ্ঞতা
                                            </h4>
                                            <p className="text-white">{selectedMember.experience}</p>
                                        </div>
                                        
                                        <div className="glass-card-dark p-4 rounded-xl">
                                            <h4 className="text-violet-400 font-semibold mb-2 flex items-center gap-2">
                                                <i className="fas fa-graduation-cap"></i> শিক্ষাগত যোগ্যতা
                                            </h4>
                                            <p className="text-white">{selectedMember.education}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="glass-card-dark p-4 rounded-xl">
                                        <h4 className="text-pink-400 font-semibold mb-3 flex items-center gap-2">
                                            <i className="fas fa-star"></i> দক্ষতা
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedMember.skills.map((skill, index) => (
                                                <span key={index} className="bg-gray-800 text-cyan-400 px-3 py-1 rounded-full text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="glass-card-dark p-4 rounded-xl">
                                        <h4 className="text-emerald-400 font-semibold mb-3 flex items-center gap-2">
                                            <i className="fas fa-phone"></i> যোগাযোগ
                                        </h4>
                                        <div className="space-y-2">
                                            <p className="text-white flex items-center gap-2">
                                                <i className="fas fa-mobile-alt text-cyan-400"></i> {selectedMember.phone}
                                            </p>
                                            <p className="text-white flex items-center gap-2">
                                                <i className="fas fa-envelope text-violet-400"></i> {selectedMember.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default TeamSection;
