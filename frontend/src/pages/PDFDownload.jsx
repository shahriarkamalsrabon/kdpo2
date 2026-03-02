import React from 'react';
import PDFDownloadForm from '../components/PDFDownloadForm';

const PDFDownload = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 pt-20">
      {/* Background Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[150px] animate-blob mix-blend-screen"></div>
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[150px] animate-blob mix-blend-screen" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] bg-pink-500/10 rounded-full blur-[150px] animate-blob mix-blend-screen" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        
        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Features Grid */}
          

          {/* Download Form */}
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/10 shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                <i className="fas fa-download text-red-400"></i>
                Enter Your Student ID
              </h2>
              <p className="text-gray-300 text-lg">
                Your Student ID can be found on your admission receipt or contact the office for assistance
              </p>
            </div>
            
            <PDFDownloadForm />
            
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <i className="fas fa-shield-alt text-green-400"></i>
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-clock text-blue-400"></i>
                  <span>Real-time Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-file-pdf text-red-400"></i>
                  <span>High Quality PDF</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default PDFDownload;