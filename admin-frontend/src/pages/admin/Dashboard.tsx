import React, { useEffect, useState } from "react";

interface Stats {
  totalCourses: number;
  totalStudents: number;
  totalEarnings: number;
  activeEnrollments: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/courses/stats");
        const data = await res.json();
        if (res.ok) setStats(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <p className="text-yellow-400 p-6">Loading dashboard...</p>;

  return (
    <section className="p-6 bg-black min-h-screen text-yellow-400">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-lg shadow-lg text-white bg-yellow-500">
          <h2 className="text-xl font-semibold">Total Courses</h2>
          <p className="text-3xl font-bold mt-2">{stats?.totalCourses}</p>
        </div>

        <div className="p-6 rounded-lg shadow-lg text-white bg-green-500">
          <h2 className="text-xl font-semibold">Total Students</h2>
          <p className="text-3xl font-bold mt-2">{stats?.totalStudents.toLocaleString()}</p>
        </div>

        <div className="p-6 rounded-lg shadow-lg text-white bg-blue-500">
          <h2 className="text-xl font-semibold">Earnings</h2>
          <p className="text-3xl font-bold mt-2">₹{stats?.totalEarnings.toLocaleString()}</p>
        </div>

        <div className="p-6 rounded-lg shadow-lg text-white bg-purple-500">
          <h2 className="text-xl font-semibold">Active Enrollments</h2>
          <p className="text-3xl font-bold mt-2">{stats?.activeEnrollments.toLocaleString()}</p>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
