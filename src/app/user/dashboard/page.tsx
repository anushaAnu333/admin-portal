'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  role: string;
  schoolId: string;
  schoolName: string;
  createdAt: string;
}

interface Student {
  _id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth: string;
  gender: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
  };
  academicInfo: {
    grade: string;
    class: string;
    section?: string;
    rollNumber: string;
    admissionDate: string;
    academicYear: string;
  };
  parentInfo: {
    fatherName: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    motherName: string;
    motherOccupation?: string;
    motherPhone?: string;
  };
  medicalInfo?: {
    bloodGroup?: string;
    allergies?: string;
    medicalConditions?: string;
    medications?: string;
  };
  status: string;
  createdAt: string;
}

export default function UserDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [studentFormData, setStudentFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    academicInfo: {
      grade: '',
      class: '',
      rollNumber: '',
    },
    parentInfo: {
      fatherName: '',
      motherName: '',
    },
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const router = useRouter();

  const fetchUserProfile = useCallback(async () => {
    try {
      const response = await fetch('/api/user/profile');
      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
      } else {
        if (response.status === 401) {
          router.push('/user/login');
        } else {
          setError(data.error || 'Failed to fetch profile');
        }
      }
    } catch {
      setError('An error occurred while fetching profile');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchUserProfile();
    fetchStudents();
  }, [fetchUserProfile]);

  const fetchStudents = async () => {
    try {
      const response = await fetch('/api/user/students');
      const data = await response.json();

      if (response.ok) {
        setStudents(data.students);
      } else {
        console.error('Failed to fetch students:', data.error);
      }
    } catch {
      console.error('Error fetching students');
    }
  };

  const handleStudentFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setStudentFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as object || {}),
          [child]: value
        }
      }));
    } else {
      setStudentFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    setSubmitSuccess('');

    try {
      const response = await fetch('/api/user/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentFormData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitSuccess('Student registered successfully!');
        setStudentFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          academicInfo: {
            grade: '',
            class: '',
            rollNumber: '',
          },
          parentInfo: {
            fatherName: '',
            motherName: '',
          },
        });
        setShowStudentForm(false);
        fetchStudents(); // Refresh the students list
      } else {
        setSubmitError(data.error || 'Failed to register student');
      }
    } catch {
      setSubmitError('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    // Clear the session cookie
    document.cookie = 'user-session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/user/login');
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'admin':
        return 'School Admin';
      case 'super':
        return 'Super (School Super Admin)';
      case 'manager':
        return 'Manager';
      case 'accountant':
        return 'Accountant';
      default:
        return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-blue-100 text-blue-800';
      case 'super':
        return 'bg-purple-100 text-purple-800';
      case 'manager':
        return 'bg-green-100 text-green-800';
      case 'accountant':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error}</div>
          <button
            onClick={() => router.push('/user/login')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Card */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Welcome, {user?.email}!
                </h2>
                <p className="text-gray-600 mb-6">
                  You are logged in to the school admin portal
                </p>
              </div>

              {/* User Info Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/* Role Card */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-sm font-medium text-gray-500">Your Role</h3>
                      <p className="text-lg font-semibold text-gray-900">
                        {getRoleDisplayName(user?.role || '')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* School Card */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-sm font-medium text-gray-500">School</h3>
                      <p className="text-lg font-semibold text-gray-900">
                        {user?.schoolName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Account Status Card */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-sm font-medium text-gray-500">Account Status</h3>
                      <p className="text-lg font-semibold text-gray-900">Active</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Role Badge */}
              <div className="mt-8 text-center">
                <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getRoleColor(user?.role || '')}`}>
                  {getRoleDisplayName(user?.role || '')}
                </span>
              </div>

              {/* Additional Info */}
              <div className="mt-8 border-t border-gray-200 pt-6">
                <div className="text-center text-sm text-gray-500">
                  <p>Account created: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                  <p className="mt-1">Email: {user?.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Student Management Section */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Student Management</h2>
              <button
                onClick={() => setShowStudentForm(!showStudentForm)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                {showStudentForm ? 'Cancel' : 'Add New Student'}
              </button>
            </div>

            {/* Student Registration Form */}
            {showStudentForm && (
              <div className="bg-white shadow sm:rounded-lg mb-8">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
                    Student Registration Form
                  </h3>

                  {submitError && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                      {submitError}
                    </div>
                  )}

                  {submitSuccess && (
                    <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                      {submitSuccess}
                    </div>
                  )}

                  <form onSubmit={handleStudentSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          id="firstName"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.firstName}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          id="lastName"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.lastName}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.email}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          id="phone"
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.phone}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="academicInfo.grade" className="block text-sm font-medium text-gray-700">
                          Grade *
                        </label>
                        <input
                          type="text"
                          name="academicInfo.grade"
                          id="academicInfo.grade"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.academicInfo.grade}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="academicInfo.class" className="block text-sm font-medium text-gray-700">
                          Class *
                        </label>
                        <input
                          type="text"
                          name="academicInfo.class"
                          id="academicInfo.class"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.academicInfo.class}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="academicInfo.rollNumber" className="block text-sm font-medium text-gray-700">
                          Roll Number *
                        </label>
                        <input
                          type="text"
                          name="academicInfo.rollNumber"
                          id="academicInfo.rollNumber"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.academicInfo.rollNumber}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="parentInfo.fatherName" className="block text-sm font-medium text-gray-700">
                          Father&apos;s Name *
                        </label>
                        <input
                          type="text"
                          name="parentInfo.fatherName"
                          id="parentInfo.fatherName"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.parentInfo.fatherName}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="parentInfo.motherName" className="block text-sm font-medium text-gray-700">
                          Mother&apos;s Name *
                        </label>
                        <input
                          type="text"
                          name="parentInfo.motherName"
                          id="parentInfo.motherName"
                          required
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                          value={studentFormData.parentInfo.motherName}
                          onChange={handleStudentFormChange}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={() => setShowStudentForm(false)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md text-sm font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
                      >
                        {submitting ? 'Registering...' : 'Register Student'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Students List */}
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Registered Students ({students.length})
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  Manage student records for {user?.schoolName}
                </p>
              </div>
              <ul className="divide-y divide-gray-200">
                {students.length === 0 ? (
                  <li className="px-4 py-5 sm:px-6">
                    <p className="text-gray-500">No students registered yet.</p>
                  </li>
                ) : (
                  students.map((student) => (
                    <li key={student._id} className="px-4 py-5 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                                <span className="text-white font-medium text-sm">
                                  {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <h4 className="text-lg font-medium text-gray-900">
                                {student.firstName} {student.lastName}
                              </h4>
                              <p className="text-sm text-gray-500">
                                Student ID: {student.studentId} | Grade: {student.academicInfo.grade} | Class: {student.academicInfo.class}
                              </p>
                              <p className="text-sm text-gray-500">
                                Email: {student.email} | Phone: {student.phone || 'N/A'}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                Registered: {new Date(student.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            student.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : student.status === 'inactive'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
