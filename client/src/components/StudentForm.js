import React, { useState, useEffect } from 'react';

const StudentForm = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    company: '',
    companyLocation: '',
    studentName: '',
    email: '',
    phoneNumber: '',
    branch: '',
    section: '',
    college: '',
    placementType: 'FTE',
    placementDate: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      const formattedDate = new Date(initialData.placementDate).toISOString().split('T')[0];
      setFormData({
        ...initialData,
        placementDate: formattedDate
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.companyLocation.trim()) newErrors.companyLocation = 'Company location is required';
    if (!formData.studentName.trim()) newErrors.studentName = 'Student name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }
    if (!formData.branch.trim()) newErrors.branch = 'Branch is required';
    if (!formData.section.trim()) newErrors.section = 'Section is required';
    if (!formData.college.trim()) newErrors.college = 'College is required';
    if (!formData.placementDate) newErrors.placementDate = 'Placement date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const branches = ['Computer Science', 'Information Technology', 'Electronics', 'Electrical', 'Mechanical', 'Civil', 'Chemical'];
  const sections = ['A', 'B', 'C', 'D'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company *
        </label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.company ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter company name"
        />
        {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Location *
        </label>
        <input
          type="text"
          name="companyLocation"
          value={formData.companyLocation}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.companyLocation ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter company location"
        />
        {errors.companyLocation && <p className="text-red-500 text-xs mt-1">{errors.companyLocation}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Student Name *
        </label>
        <input
          type="text"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.studentName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter student name"
        />
        {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter email address"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number *
        </label>
        <input
          type="tel"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter phone number"
        />
        {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Branch *
        </label>
        <select
          name="branch"
          value={formData.branch}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.branch ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select branch</option>
          {branches.map(branch => (
            <option key={branch} value={branch}>{branch}</option>
          ))}
        </select>
        {errors.branch && <p className="text-red-500 text-xs mt-1">{errors.branch}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Section *
        </label>
        <select
          name="section"
          value={formData.section}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.section ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select section</option>
          {sections.map(section => (
            <option key={section} value={section}>{section}</option>
          ))}
        </select>
        {errors.section && <p className="text-red-500 text-xs mt-1">{errors.section}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          College *
        </label>
        <input
          type="text"
          name="college"
          value={formData.college}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.college ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter college name"
        />
        {errors.college && <p className="text-red-500 text-xs mt-1">{errors.college}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Placement Type *
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="placementType"
              value="FTE"
              checked={formData.placementType === 'FTE'}
              onChange={handleChange}
              className="mr-2"
            />
            Full Time (FTE)
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="placementType"
              value="Internship"
              checked={formData.placementType === 'Internship'}
              onChange={handleChange}
              className="mr-2"
            />
            Internship
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Placement Date *
        </label>
        <input
          type="date"
          name="placementDate"
          value={formData.placementDate}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.placementDate ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.placementDate && <p className="text-red-500 text-xs mt-1">{errors.placementDate}</p>}
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-200"
        >
          {initialData ? 'Update' : 'Save'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded transition duration-200"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
