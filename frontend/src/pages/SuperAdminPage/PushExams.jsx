import React, { useState } from "react";

const examsList = [
  { id: 1, title: "Midterm Mathematics" },
  { id: 2, title: "English Final Exam" },
  { id: 3, title: "Physics Quiz" }
];

const schoolsList = [
  { id: 1, name: "School A" },
  { id: 2, name: "School B" },
  { id: 3, name: "School C" },
  { id: 4, name: "School D" }
];

const PushExams = () => {
  const [selectedExam, setSelectedExam] = useState(examsList[0].id);
  const [selectedSchools, setSelectedSchools] = useState([]);

  const handleSchoolSelect = (schoolId) => {
    if (selectedSchools.includes(schoolId)) {
      setSelectedSchools(selectedSchools.filter((id) => id !== schoolId));
    } else {
      setSelectedSchools([...selectedSchools, schoolId]);
    }
  };

  const handlePushExam = () => {
    const examData = {
      examId: selectedExam,
      schools: selectedSchools
    };
    console.log("Exam Pushed:", examData);
    alert("Exam successfully pushed! Check console for data.");
  };

  return (
    <div className="p-6 space-y-6 lg:ml-64">
      {/* Header */}
      <h1 className="text-2xl font-bold">Push Exam to Schools</h1>

      {/* Select Exam */}
      <div className="bg-white shadow rounded p-6 space-y-4">
        <label className="block font-medium mb-2">Select Exam</label>
        <select
          className="border rounded w-full px-3 py-2"
          value={selectedExam}
          onChange={(e) => setSelectedExam(Number(e.target.value))}
        >
          {examsList.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.title}
            </option>
          ))}
        </select>
      </div>

      {/* Select Schools */}
      <div className="bg-white shadow rounded p-6 space-y-4">
        <h2 className="text-lg font-semibold">Select Schools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {schoolsList.map((school) => (
            <label
              key={school.id}
              className="flex items-center space-x-2 p-2 border rounded hover:bg-gray-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedSchools.includes(school.id)}
                onChange={() => handleSchoolSelect(school.id)}
              />
              <span>{school.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Push Button */}
      <div className="flex justify-end">
        <button
          onClick={handlePushExam}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Push Exam
        </button>
      </div>
    </div>
  );
};

export default PushExams;