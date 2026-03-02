import React, { useState, useEffect } from 'react';
import { usersAPI, batchesAPI } from '../utils/api';
import { Users, BookOpen, Calendar, Phone, Mail, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentDetails = ({ studentId, onClose }) => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentDetails();
  }, [studentId]);

  const fetchStudentDetails = async () => {
    try {
      const response = await usersAPI.getUser(studentId);
      setStudent(response.data);
    } catch (error) {
      toast.error('Failed to fetch student details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!student) {
    return <div className="text-center text-gray-500">Student not found</div>;
  }

  return (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-medium">Student ID:</span>
            <span>{student.studentId}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Name (English):</span>
            <span>{student.nameEnglish || student.name}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Name (Bangla):</span>
            <span>{student.nameBangla}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Father's Name:</span>
            <span>{student.fatherName}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Mother's Name:</span>
            <span>{student.motherName}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Date of Birth:</span>
            <span>{student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'N/A'}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Age:</span>
            <span>{student.age || 'N/A'}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Gender:</span>
            <span>{student.gender}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">NID/Birth Certificate:</span>
            <span>{student.nidOrBirth}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 text-gray-400" />
            <span>{student.email}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-gray-400" />
            <span>{student.mobile || student.phone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-gray-400" />
            <span className="font-medium">Guardian:</span>
            <span>{student.guardianMobile}</span>
          </div>
        </div>
      </div>

      {/* Address Info */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Address Information</h3>
        <div className="space-y-3">
          <div>
            <span className="font-medium">Permanent Address:</span>
            <p className="text-gray-600 mt-1">{student.permanentAddress}</p>
          </div>
          <div>
            <span className="font-medium">Present Address:</span>
            <p className="text-gray-600 mt-1">{student.presentAddress}</p>
          </div>
        </div>
      </div>

      {/* Education Info */}
      {student.education && student.education.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">Educational Qualifications</h3>
          <div className="space-y-3">
            {student.education.map((edu, index) => (
              <div key={index} className="bg-white p-3 rounded border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <div><strong>Exam:</strong> {edu.examName}</div>
                  <div><strong>Year:</strong> {edu.passingYear}</div>
                  <div><strong>GPA/CGPA:</strong> {edu.result}</div>
                  <div><strong>Board:</strong> {edu.board}</div>
                  <div><strong>Roll:</strong> {edu.rollNumber}</div>
                  <div><strong>Registration:</strong> {edu.registrationNumber}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Batch Info */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 flex items-center space-x-2">
          <Users className="h-5 w-5 text-blue-600" />
          <span>Current Batch</span>
        </h3>
        {student.batch ? (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="font-medium">Batch:</span>
              <span>{student.batch.name}</span>
            </div>
            {student.batch.course && (
              <div className="flex items-center space-x-2">
                <span className="font-medium">Course Type:</span>
                <span>{student.batch.course}</span>
              </div>
            )}
            {student.batch.teacher && (
              <div className="flex items-center space-x-2">
                <span className="font-medium">Teacher:</span>
                <span>{student.batch.teacher.name}</span>
              </div>
            )}
            {student.batch.schedule && (
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span>
                  {student.batch.schedule.days?.join(', ')} | 
                  {student.batch.schedule.time?.start} - {student.batch.schedule.time?.end}
                </span>
              </div>
            )}
          </div>
        ) : (
          <p className="text-gray-500">Not assigned to any batch</p>
        )}
      </div>

      <div className="flex justify-end">
        <button onClick={onClose} className="btn-secondary">
          Close
        </button>
      </div>
    </div>
  );
};

export default StudentDetails;