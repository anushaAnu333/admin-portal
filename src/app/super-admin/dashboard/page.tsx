'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface School {
  _id: string;
  name: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  createdAt: string;
}

export default function SuperAdminDashboard() {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await fetch('/api/super-admin/schools');
      const data = await response.json();

      if (response.ok) {
        setSchools(data.schools);
      } else {
        setError(data.error || 'Failed to fetch schools');
      }
    } catch {
      setError('An error occurred while fetching schools');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    // Clear the session cookie
    document.cookie = 'super-admin-session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/super-admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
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
          {/* Register School Button */}
          <div className="mb-8">
            <Link
              href="/super-admin/register-school"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-lg font-medium inline-block"
            >
              Register New School
            </Link>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Schools List */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Registered Schools
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Manage schools and their users
              </p>
            </div>
            <ul className="divide-y divide-gray-200">
              {schools.length === 0 ? (
                <li className="px-4 py-5 sm:px-6">
                  <p className="text-gray-500">No schools registered yet.</p>
                </li>
              ) : (
                schools.map((school) => (
                  <li key={school._id} className="px-4 py-5 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900">
                          {school.name}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          {school.address}
                        </p>
                        <p className="text-sm text-gray-500">
                          Email: {school.contactEmail} | Phone: {school.contactPhone}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Created: {new Date(school.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="ml-4">
                        <Link
                          href={`/super-admin/schools/${school._id}/manage-users`}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                        >
                          Manage Users
                        </Link>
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

