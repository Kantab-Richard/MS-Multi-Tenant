import React, { useState } from "react";

// Sample Data
const examsList = [
  { id: 1, title: "Midterm Mathematics" },
  { id: 2, title: "English Final Exam" },
];

const schoolsList = [
  { 
    id: 1, 
    name: "School A", 
    classes: [
      { id: 1, name: "Class 1", students: ["Alice", "Bob"] },
      { id: 2, name: "Class 2", students: ["Charlie", "David"] },
    ]
  },
  { 
    id: 2, 
    name: "School B",
    classes: [
      { id: 3, name: "Class 3", students: ["Eve", "Frank"] }
    ]
  }
];

const PushExamGranular = () => {
  const [selectedExam, setSelectedExam] = useState(examsList[0].id);
  const [expandedSchools, setExpandedSchools] = useState([]);
  const [expandedClasses, setExpandedClasses] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const toggleSchool = (schoolId) => {
    setExpandedSchools(expandedSchools.includes(schoolId)
      ? expandedSchools.filter(id => id !== schoolId)
      : [...expandedSchools, schoolId]
    );
  };

  const toggleClass = (classId) => {
    setExpandedClasses(expandedClasses.includes(classId)
      ? expandedClasses.filter(id => id !== classId)
      : [...expandedClasses, classId]
    );
  };

  const toggleStudent = (studentId) => {
    setSelectedStudents(selectedStudents.includes(studentId)
      ? selectedStudents.filter(id => id !== studentId)
      : [...selectedStudents, studentId]
    );
  };

  const handlePushExam = () => {
    console.log("Exam pushed to:", {
      examId: selectedExam,
      students: selectedStudents
    });
    alert("Exam pushed! Check console for details.");
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Push Exam to Students</h1>

      {/* Select Exam */}
      <div className="bg-white shadow rounded p-4">
        <label className="font-medium mb-2 block">Select Exam</label>
        <select
          className="border rounded w-full px-3 py-2"
          value={selectedExam}
          onChange={e => setSelectedExam(Number(e.target.value))}
        >
          {examsList.map(exam => (
            <option key={exam.id} value={exam.id}>{exam.title}</option>
          ))}
        </select>
      </div>

      {/* Schools & Classes */}
      <div className="bg-white shadow rounded p-4 space-y-2">
        <h2 className="font-semibold text-lg mb-2">Select Students</h2>

        {schoolsList.map(school => (
          <div key={school.id} className="border rounded p-2">
            {/* School Header */}
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSchool(school.id)}>
              <span className="font-medium">{school.name}</span>
              <span>{expandedSchools.includes(school.id) ? "-" : "+"}</span>
            </div>

            {/* Classes */}
            {expandedSchools.includes(school.id) && (
              <div className="ml-6 mt-2 space-y-2">
                {school.classes.map(cls => (
                  <div key={cls.id} className="border-l pl-4">
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleClass(cls.id)}>
                      <span className="font-medium">{cls.name}</span>
                      <span>{expandedClasses.includes(cls.id) ? "-" : "+"}</span>
                    </div>

                    {/* Students */}
                    {expandedClasses.includes(cls.id) && (
                      <div className="ml-6 mt-1 space-y-1">
                        {cls.students.map(student => (
                          <label key={student} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={selectedStudents.includes(`${cls.id}-${student}`)}
                              onChange={() => toggleStudent(`${cls.id}-${student}`)}
                            />
                            <span>{student}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Push Button */}
      <div className="flex justify-end">
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          onClick={handlePushExam}
        >
          Push Exam
        </button>
      </div>

    </div>
  );
};

export default PushExamGranular;