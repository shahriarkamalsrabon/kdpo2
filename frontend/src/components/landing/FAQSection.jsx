import React from 'react';

const FAQSection = () => (
    <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 reveal-up">
                <span className="text-cyan-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Any Questions?</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">সাধারণ <span className="gradient-text-animated">প্রশ্নোত্তর (FAQ)</span></h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto rounded-full"></div>
            </div>
            <div className="space-y-6 reveal-up" style={{ transitionDelay: '100ms' }}>
                {/* FAQ 1 */}
                <details className="group glass-card-dark rounded-[1.5rem] p-6 open:bg-white/5 transition-all cursor-pointer">
                    <summary className="flex justify-between items-center font-bold text-xl text-white list-none outline-none">
                        আপনি কী কী ধরনের অনলাইন কাজ করেন?
                        <span className="transition-transform duration-300 group-open:rotate-180 text-cyan-400 bg-cyan-400/10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ml-4">
                            <i className="fas fa-chevron-down"></i>
                        </span>
                    </summary>
                    <p className="text-gray-400 mt-6 leading-relaxed border-t border-gray-700/50 pt-4 text-lg">আমি সকল প্রকার সরকারি ও বেসরকারি চাকরির আবেদন, পাসপোর্ট আবেদন, জন্ম নিবন্ধন তৈরি ও সংশোধন, টিন (TIN) সার্টিফিকেট, ভিসা প্রসেসিং, বিশ্ববিদ্যালয়ের ভর্তি ফরম পূরণসহ যাবতীয় ডিজিটাল কাজ করে থাকি।</p>
                </details>
                {/* FAQ 2 */}
                <details className="group glass-card-dark rounded-[1.5rem] p-6 open:bg-white/5 transition-all cursor-pointer">
                    <summary className="flex justify-between items-center font-bold text-xl text-white list-none outline-none">
                        কম্পিউটার প্রশিক্ষণে কী কী শেখানো হয়?
                        <span className="transition-transform duration-300 group-open:rotate-180 text-violet-400 bg-violet-400/10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ml-4">
                            <i className="fas fa-chevron-down"></i>
                        </span>
                    </summary>
                    <p className="text-gray-400 mt-6 leading-relaxed border-t border-gray-700/50 pt-4 text-lg">বেসিক কম্পিউটার অপারেশন, মাইক্রোসফট অফিস (Word, Excel, PowerPoint), ইন্টারনেট ব্রাউজিং ও ই-মেইল পরিচালনা, এবং বেসিক গ্রাফিক্স ডিজাইনের কাজ শেখানো হয় যাতে একজন শিক্ষার্থী যেকোনো অফিসিয়াল কাজ করতে পারে।</p>
                </details>
                {/* FAQ 3 */}
                <details className="group glass-card-dark rounded-[1.5rem] p-6 open:bg-white/5 transition-all cursor-pointer">
                    <summary className="flex justify-between items-center font-bold text-xl text-white list-none outline-none">
                        অফিস খোলার সময়সূচি কী?
                        <span className="transition-transform duration-300 group-open:rotate-180 text-pink-400 bg-pink-400/10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ml-4">
                            <i className="fas fa-chevron-down"></i>
                        </span>
                    </summary>
                    <p className="text-gray-400 mt-6 leading-relaxed border-t border-gray-700/50 pt-4 text-lg">আমাদের অফিস সপ্তাহের ৬ দিন (শনিবার থেকে বৃহস্পতিবার) সকাল ৯:০০ টা থেকে রাত ৯:০০ টা পর্যন্ত খোলা থাকে। শুক্রবার শুধুমাত্র বিশেষ প্রয়োজনে যোগাযোগ সাপেক্ষে সেবা প্রদান করা হয়।</p>
                </details>
                {/* FAQ 4 */}
                <details className="group glass-card-dark rounded-[1.5rem] p-6 open:bg-white/5 transition-all cursor-pointer">
                    <summary className="flex justify-between items-center font-bold text-xl text-white list-none outline-none">
                        আমি কি দূরে বসে অনলাইনে সেবা নিতে পারবো?
                        <span className="transition-transform duration-300 group-open:rotate-180 text-emerald-400 bg-emerald-400/10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ml-4">
                            <i className="fas fa-chevron-down"></i>
                        </span>
                    </summary>
                    <p className="text-gray-400 mt-6 leading-relaxed border-t border-gray-700/50 pt-4 text-lg">হ্যাঁ, অবশ্যই! আপনি হোয়াটসঅ্যাপ বা ইমেইলের মাধ্যমে আপনার প্রয়োজনীয় ডকুমেন্টস পাঠালে আমরা অনলাইনে কাজ সম্পন্ন করে পিডিএফ কপি বা রশিদ আপনাকে পাঠিয়ে দেবো। পেমেন্ট মোবাইল ব্যাংকিং এর মাধ্যমে করতে পারবেন।</p>
                </details>
            </div>
        </div>
    </section>
);

export default FAQSection;
