import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Exams = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const [exams, setExams] = useState([
    { id: 1, name: "Midterm Mathematics", subject: "Mathematics", duration: "60 mins", marks: 100, status: "Active" },
    { id: 2, name: "English Final Exam", subject: "English", duration: "90 mins", marks: 100, status: "Scheduled" },
    { id: 3, name: "Physics Quiz", subject: "Physics", duration: "45 mins", marks: 50, status: "Completed" },
    { id: 4, name: "Biology Test", subject: "Biology", duration: "60 mins", marks: 80, status: "Active" }
  ]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const statusColor = (status) => {
    switch (status) {
      case "Active": return "bg-green-500";
      case "Scheduled": return "bg-yellow-500";
      case "Completed": return "bg-gray-500";
      default: return "bg-blue-500";
    }
  };

  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.name.toLowerCase().includes(search.toLowerCase()) ||
      exam.subject.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || exam.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this exam?")) {
      setExams(exams.filter((e) => e.id !== id));
    }
  };

  const ExamCard = ({ exam }) => (
    <div className="bg-white shadow rounded-lg p-4 mb-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold">{exam.name}</h3>
        <span className={`text-white text-xs px-3 py-1 rounded ${statusColor(exam.status)}`}>
          {exam.status}
        </span>
      </div>
      <p className="text-gray-600">{exam.subject}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="text-sm">{exam.duration}</span>
        <span className="text-sm">{exam.marks} Marks</span>
      </div>
      <div className="mt-4 flex justify-end space-x-2">
        <button className="text-blue-600 hover:underline">View</button>
        <button className="text-yellow-600 hover:underline">Edit</button>
        <button
          className="text-red-600 hover:underline"
          onClick={() => handleDelete(exam.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 lg:ml-64">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h1 className="text-2xl font-bold mb-4 sm:mb-0">Exams</h1>

        <Link
          to="/create-exam"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"/>
          </svg>
          Create Exam
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <input
          type="text"
          placeholder="Search exams..."
          className="border rounded px-3 py-2 w-full md:w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded px-3 py-2 w-full md:w-48"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Scheduled</option>
          <option>Completed</option>
        </select>
      </div>

      {/* Exam List */}
      {isMobile ? (
        <div>
          {filteredExams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Exam Name</th>
                <th className="p-3 text-left">Subject</th>
                <th className="p-3 text-left">Duration</th>
                <th className="p-3 text-left">Marks</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{exam.name}</td>
                  <td className="p-3">{exam.subject}</td>
                  <td className="p-3">{exam.duration}</td>
                  <td className="p-3">{exam.marks}</td>
                  <td className="p-3">
                    <span className={`text-white text-xs px-3 py-1 rounded ${statusColor(exam.status)}`}>
                      {exam.status}
                    </span>
                  </td>
                  <td className="p-3 space-x-2">
                    <button className="text-blue-600 hover:underline">View</button>
                    <button className="text-yellow-600 hover:underline">Edit</button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(exam.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-gray-600">
        <span className="mb-2 sm:mb-0">Showing {filteredExams.length} exams</span>
        <div className="flex space-x-1">
          <button className="px-3 py-1 border rounded hover:bg-gray-100">Prev</button>
          <button className="px-3 py-1 border rounded bg-blue-600 text-white">1</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">Next</button>
        </div>
      </div>
    </div>
  );
};

export default Exams;