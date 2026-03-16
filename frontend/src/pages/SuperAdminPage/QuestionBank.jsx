import React, { useState, useEffect } from "react";

const QuestionModal = ({ isOpen, onClose, onSave, questionData, subjects = [], exams = [] }) => {
  const [question, setQuestion] = useState("");
  const [subject, setSubject] = useState(subjects.length > 0 ? subjects[0] : "");
  const [exam, setExam] = useState(exams.length > 0 ? exams[0] : "");
  const [type, setType] = useState("MCQ");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  // Populate form if editing
  useEffect(() => {
    if (questionData) {
      setQuestion(questionData.text);
      setSubject(questionData.subject);
      setExam(questionData.exam);
      setType(questionData.type);
      setOptions(questionData.options.length ? questionData.options : ["", "", "", ""]);
      setAnswer(questionData.answer);
    } else {
      setQuestion("");
      setSubject(subjects.length > 0 ? subjects[0] : "");
      setExam(exams.length > 0 ? exams[0] : "");
      setType("MCQ");
      setOptions(["", "", "", ""]);
      setAnswer("");
    }
  }, [questionData, subjects, exams]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSave = () => {
    const data = {
      text: question,
      subject,
      exam,
      type,
      options: type === "MCQ" ? options : [],
      answer
    };
    onSave(data);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl p-6 space-y-4 relative">
        <h2 className="text-xl font-bold">{questionData ? "Edit Question" : "Add Question"}</h2>
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
          onClick={onClose}
        >
          ×
        </button>

        <div className="space-y-3">
          <div>
            <label className="block font-medium mb-1">Question</label>
            <input
              type="text"
              className="border rounded w-full px-3 py-2"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block font-medium mb-1">Subject</label>
              <select
                className="border rounded w-full px-3 py-2"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {subjects.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-medium mb-1">Exam</label>
              <select
                className="border rounded w-full px-3 py-2"
                value={exam}
                onChange={(e) => setExam(e.target.value)}
              >
                {exams.map((e) => (
                  <option key={e}>{e}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-medium mb-1">Type</label>
              <select
                className="border rounded w-full px-3 py-2"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option>MCQ</option>
                <option>Essay</option>
              </select>
            </div>
          </div>

          {/* MCQ Options */}
          {type === "MCQ" && (
            <div className="space-y-2">
              {options.map((opt, index) => (
                <input
                  key={index}
                  type="text"
                  className="border rounded w-full px-3 py-2"
                  placeholder={`Option ${index + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                />
              ))}
            </div>
          )}

          <div>
            <label className="block font-medium mb-1">Correct Answer</label>
            <input
              type="text"
              className="border rounded w-full px-3 py-2"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={handleSave}
          >
            {questionData ? "Update Question" : "Add Question"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionModal;