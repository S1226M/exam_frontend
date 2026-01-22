"use client";

import { useEffect, useState } from "react";
import { GetAllUser } from "../../../../services/user";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface User {
  UserID: number;
  UserName: string;
  UserRole: string;
  RestaurantID: number;
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await GetAllUser(token);
        setUsers(res);
      } catch (err) {
        setError("Failed to load users. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  console.log(users)
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">User Management</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Username</th>
              <th className="py-2 px-4 border-b">Role</th>
              <th className="py-2 px-4 border-b">Restaurant ID</th>
              <th className="py-2 px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.UserID} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b text-center">{user.UserID}</td>
                  <td className="py-2 px-4 border-b">{user.UserName}</td>
                  <td className="py-2 px-4 border-b">{user.UserRole}</td>
                  <td className="py-2 px-4 border-b text-center">{user.RestaurantID}</td>
                  <td className="py-2 px-4 border-b text-center">
                    <Link href={`/manager/users/${user.UserID}`} className="text-blue-500 hover:text-blue-700">View</Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-4">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}