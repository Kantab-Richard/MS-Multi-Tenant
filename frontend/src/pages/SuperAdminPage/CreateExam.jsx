import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const subjects = ["Mathematics", "English", "Physics", "Biology", "Chemistry"];
const schools = ["School A", "School B", "School C", "School D"];

const CreateExam = () => {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [duration, setDuration] = useState("");
  const [startDate, setStartDate] = useState("");
  const [questions, setQuestions] = useState([
    { question: "", type: "MCQ", options: ["", "", "", ""], answer: "", open: true }
  ]);
  const [selectedSchools, setSelectedSchools] = useState([]);

  // Add new question
  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", type: "MCQ", options: ["", "", "", ""], answer: "", open: true }
    ]);
  };

  // Toggle open/close question
  const toggleQuestion = (index) => {
    const updated = [...questions];
    updated[index].open = !updated[index].open;
    setQuestions(updated);
  };

  // Change question or answer
  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  // Change MCQ options
  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  // Select/Deselect schools
  const handleSchoolSelect = (school) => {
    if (selectedSchools.includes(school)) {
      setSelectedSchools(selectedSchools.filter((s) => s !== school));
    } else {
      setSelectedSchools([...selectedSchools, school]);
    }
  };

  // Handle drag end
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const updated = Array.from(questions);
    const [moved] = updated.splice(result.source.index, 1);
    updated.splice(result.destination.index, 0, moved);
    setQuestions(updated);
  };

  // Submit exam
  const handleSubmit = () => {
    const examData = { title, subject, duration, startDate, questions, assignedSchools: selectedSchools };
    console.log("Exam Created:", examData);
    alert("Exam created! Check console for data.");
  };

  return (
    <div className="lg:ml-64 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Create Exam</h1>

      {/* Exam Info */}
      <div className="bg-white shadow rounded p-6 space-y-4">
        <div>
          <label className="block mb-1 font-medium">Exam Title</label>
          <input
            type="text"
            className="border rounded w-full px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter exam title"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block mb-1 font-medium">Subject</label>
            <select
              className="border rounded w-full px-3 py-2"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              {subjects.map((subj) => <option key={subj}>{subj}</option>)}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">Duration (minutes)</label>
            <input
              type="number"
              className="border rounded w-full px-3 py-2"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g., 60"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Start Date & Time</label>
            <input
              type="datetime-local"
              className="border rounded w-full px-3 py-2"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Questions Section */}
      <div className="bg-white shadow rounded p-6 space-y-4">
        <h2 className="text-lg font-semibold">Questions</h2>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="questions">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {questions.map((q, index) => (
                  <Draggable key={index} draggableId={`q-${index}`} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="border rounded"
                      >
                        <button
                          className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 flex justify-between items-center"
                          onClick={() => toggleQuestion(index)}
                        >
                          <span>Question {index + 1}: {q.question || "(No text yet)"}</span>
                          <span>{q.open ? "▲" : "▼"}</span>
                        </button>

                        {q.open && (
                          <div className="p-4 space-y-3">
                            <input
                              type="text"
                              className="border rounded w-full px-3 py-2"
                              placeholder="Enter question text"
                              value={q.question}
                              onChange={(e) => handleQuestionChange(index, "question", e.target.value)}
                            />

                            <label className="block font-medium">Type</label>
                            <select
                              className="border rounded w-full px-3 py-2"
                              value={q.type}
                              onChange={(e) => handleQuestionChange(index, "type", e.target.value)}
                            >
                              <option>MCQ</option>
                              <option>Essay</option>
                            </select>

                            {q.type === "MCQ" && (
                              <div className="space-y-2">
                                {q.options.map((opt, optIndex) => (
                                  <input
                                    key={optIndex}
                                    type="text"
                                    className="border rounded w-full px-3 py-2"
                                    placeholder={`Option ${optIndex + 1}`}
                                    value={opt}
                                    onChange={(e) => handleOptionChange(index, optIndex, e.target.value)}
                                  />
                                ))}

                                <input
                                  type="text"
                                  className="border rounded w-full px-3 py-2 mt-1"
                                  placeholder="Correct Answer"
                                  value={q.answer}
                                  onChange={(e) => handleQuestionChange(index, "answer", e.target.value)}
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={handleAddQuestion}
        >
          + Add Question
        </button>
      </div>

      {/* Assign to Schools */}
      <div className="bg-white shadow rounded p-6 space-y-3">
        <h2 className="text-lg font-semibold">Assign to Schools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {schools.map((school) => (
            <label key={school} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedSchools.includes(school)}
                onChange={() => handleSchoolSelect(school)}
              />
              <span>{school}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Create Exam
        </button>
      </div>
    </div>
  );
};

export default CreateExam;