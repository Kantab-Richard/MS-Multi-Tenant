import React from 'react';

const SummaryCards = () => {
  const cards = [
    {
      title: "TOTAL SCHOOLS",
      value: 12,
      color: "bg-indigo-500",
      icon: "fas fa-school"
    },
    {
      title: "TOTAL STUDENTS",
      value: 1540,
      color: "bg-blue-500",
      icon: "fas fa-user-graduate"
    },
    {
      title: "TOTAL EXAMS",
      value: 38,
      color: "bg-green-500",
      icon: "fas fa-pencil-alt"
    },
    {
      title: "ACTIVE EXAMS",
      value: 6,
      color: "bg-yellow-500",
      icon: "fas fa-clock"
    },
    {
      title: "QUESTION BANK",
      value: 450,
      color: "bg-purple-500",
      icon: "fas fa-database"
    },
    {
      title: "EXAMS COMPLETED",
      value: 22,
      color: "bg-red-500",
      icon: "fas fa-check-circle"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.color} text-white p-5 rounded-lg flex items-center justify-between shadow-md hover:scale-105 transition-transform`}
        >
          <div>
            <div className="text-2xl font-bold">{card.value}</div>
            <div className="text-sm opacity-90">{card.title}</div>
          </div>

          <i className={`${card.icon} text-3xl opacity-80`}></i>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;