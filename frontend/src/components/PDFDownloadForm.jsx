import React, { useState } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

const PDFDownloadForm = () => {
  const [studentId, setStudentId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDownload = async (e) => {
    e.preventDefault();
    
    if (!studentId.trim()) {
      setError('Please enter your Student ID');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/pdf/user/${studentId.trim()}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Student not found. Please check your Student ID.');
        }
        throw new Error('Failed to generate PDF. Please try again.');
      }

      // Get the PDF blob
      const blob = await response.blob();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `student_${studentId}_profile.pdf`;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      // Reset form
      setStudentId('');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleDownload} className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter your Student ID (e.g., ST0001)"
          className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-cyan-400 focus:bg-white/20 transition-all duration-300"
          disabled={isLoading}
        />
        {error && (
          <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
      >
        {isLoading ? (
          <>
            <i className="fas fa-spinner fa-spin"></i>
            Generating...
          </>
        ) : (
          <>
            <i className="fas fa-download"></i>
            Download PDF
          </>
        )}
      </button>
    </form>
  );
};

export default PDFDownloadForm;