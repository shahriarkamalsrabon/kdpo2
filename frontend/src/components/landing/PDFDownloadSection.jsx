import React from 'react';
import PDFDownloadForm from '../PDFDownloadForm';

const PDFDownloadSection = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5 rounded-3xl blur-3xl"></div>
        
        <div className="relative bg-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/10 shadow-2xl">
          {/* Header */}
          <div className="mb-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-red-400/40 bg-red-400/10 text-red-400 text-sm font-medium mb-6 backdrop-blur-sm">
              <i className="fas fa-file-pdf mr-2"></i>
              Student Profile Download
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Download Your Complete
              <span className="block gradient-text-animated">Student Profile</span>
            </h2>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Get a comprehensive PDF report containing all your academic information, fee details, attendance records, and more - beautifully formatted and ready to download.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-user-graduate text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Personal Info</h3>
              <p className="text-gray-400 text-sm">Complete personal and contact details</p>
            </div>
            
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-money-bill-wave text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Fee Records</h3>
              <p className="text-gray-400 text-sm">Payment history and due amounts</p>
            </div>
            
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-calendar-check text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Attendance</h3>
              <p className="text-gray-400 text-sm">Recent attendance and activity logs</p>
            </div>
          </div>

          {/* Download Form */}
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-semibold text-white mb-4 flex items-center justify-center gap-2">
              <i className="fas fa-download text-red-400"></i>
              Enter Your Student ID
            </h3>
            <p className="text-gray-300 mb-6">Your Student ID can be found on your admission receipt or contact the office</p>
            <PDFDownloadForm />
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              <i className="fas fa-shield-alt text-green-400 mr-1"></i>
              Your data is secure and the PDF is generated in real-time
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PDFDownloadSection;