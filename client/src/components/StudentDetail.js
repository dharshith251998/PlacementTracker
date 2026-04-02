import React from 'react';

const StudentDetail = ({ student }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatPhoneNumber = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return phone;
  };

  return (
    <div className="space-y-4">
      <div className="border-b pb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {student.studentName}
        </h3>
        <div className="flex items-center space-x-2">
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            student.placementType === 'FTE' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {student.placementType}
          </span>
          <span className="text-sm text-gray-500">
            Placed on {formatDate(student.placementDate)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-1">Company</h4>
          <p className="text-gray-900 font-medium">{student.company}</p>
          <p className="text-sm text-gray-600">{student.companyLocation}</p>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-1">Contact Information</h4>
          <div className="space-y-1">
            <p className="text-gray-900">
              <span className="text-sm text-gray-600">Email:</span> {student.email}
            </p>
            <p className="text-gray-900">
              <span className="text-sm text-gray-600">Phone:</span> {formatPhoneNumber(student.phoneNumber)}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-1">Academic Information</h4>
          <div className="space-y-1">
            <p className="text-gray-900">
              <span className="text-sm text-gray-600">College:</span> {student.college}
            </p>
            <p className="text-gray-900">
              <span className="text-sm text-gray-600">Branch:</span> {student.branch}
            </p>
            <p className="text-gray-900">
              <span className="text-sm text-gray-600">Section:</span> {student.section}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-1">Record Information</h4>
          <div className="space-y-1">
            <p className="text-sm text-gray-600">
              Created: {formatDate(student.createdAt)}
            </p>
            {student.updatedAt !== student.createdAt && (
              <p className="text-sm text-gray-600">
                Last Updated: {formatDate(student.updatedAt)}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t">
        <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-800">
                This student is successfully placed at {student.company}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
