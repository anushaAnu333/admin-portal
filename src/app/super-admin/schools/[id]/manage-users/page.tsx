'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface User {
  _id: string;
  email: string;
  role: string;
  schoolName: string;
  createdAt: string;
}

interface School {
  _id: string;
  name: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
}

export default function ManageUsers() {
  const [school, setSchool] = useState<School | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'admin',
  });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');
  const params = useParams();
  const schoolId = params.id as string;

  const fetchSchoolAndUsers = useCallback(async () => {
    try {
      // Fetch school details
      const schoolResponse = await fetch('/api/super-admin/schools');
      const schoolData = await schoolResponse.json();
      
      if (schoolResponse.ok) {
        const foundSchool = schoolData.schools.find((s: School) => s._id === schoolId);
        if (foundSchool) {
          setSchool(foundSchool);
        } else {
          setError('School not found');
          return;
        }
      }

      // Fetch users for this school
      const usersResponse = await fetch(`/api/super-admin/users?schoolId=${schoolId}`);
      const usersData = await usersResponse.json();

      if (usersResponse.ok) {
        setUsers(usersData.users);
      } else {
        setError(usersData.error || 'Failed to fetch users');
      }
    } catch {
      setError('An error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  }, [schoolId]);

  useEffect(() => {
    if (schoolId) {
      fetchSchoolAndUsers();
    }
  }, [schoolId, fetchSchoolAndUsers]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setCreateError('');
    setCreateSuccess('');

    try {
      const response = await fetch('/api/super-admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          schoolId,
          schoolName: school?.name,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setCreateSuccess('User created successfully!');
        setFormData({
          email: '',
          password: '',
          role: 'admin',
        });
        setShowCreateForm(false);
        fetchSchoolAndUsers(); // Refresh the users list
      } else {
        setCreateError(data.error || 'Failed to create user');
      }
    } catch {
      setCreateError('An error occurred. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
          <Link
            href="/super-admin/dashboard"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
          >
            Back to Dashboard
          </Link>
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
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manage Users</h1>
              <p className="text-gray-600 mt-1">{school?.name}</p>
            </div>
            <Link
              href="/super-admin/dashboard"
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Create User Button */}
          <div className="mb-6">
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              {showCreateForm ? 'Cancel' : 'Create New User'}
            </button>
          </div>

          {/* Create User Form */}
          {showCreateForm && (
            <div className="bg-white shadow sm:rounded-lg mb-6">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Create New User
                </h3>

                {createError && (
                  <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {createError}
                  </div>
                )}

                {createSuccess && (
                  <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                    {createSuccess}
                  </div>
                )}

                <form onSubmit={handleCreateUser} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                        placeholder="user@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password *
                      </label>
                      <input
                        type="password"
                        name="password"
                        id="password"
                        required
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border text-gray-900 bg-white"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                      Role *
                    </label>
                    <select
                      name="role"
                      id="role"
                      required
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2 border"
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="admin">School Admin</option>
                      <option value="super">Super (School Super Admin)</option>
                      <option value="manager">Manager</option>
                      <option value="accountant">Accountant</option>
                    </select>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={creating}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
                    >
                      {creating ? 'Creating...' : 'Create User'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Users List */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                School Users
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Manage user accounts for {school?.name}
              </p>
            </div>
            <ul className="divide-y divide-gray-200">
              {users.length === 0 ? (
                <li className="px-4 py-5 sm:px-6">
                  <p className="text-gray-500">No users created yet.</p>
                </li>
              ) : (
                users.map((user) => (
                  <li key={user._id} className="px-4 py-5 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900">
                          {user.email}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          Role: <span className="font-medium capitalize">{user.role}</span>
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Created: {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
