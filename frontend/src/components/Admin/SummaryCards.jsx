import React from 'react';

const SummaryCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-teal-500 text-white rounded-lg p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-3xl font-bold">3</h3>
          <p>Total Students</p>
        </div>
        <button className="text-sm text-white flex items-center mt-4">
          More info <i className="fas fa-arrow-circle-right ml-2"></i>
        </button>
      </div>
      <div className="bg-green-500 text-white rounded-lg p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-3xl font-bold">4</h3>
          <p>Total Staffs</p>
        </div>
        <button className="text-sm text-white flex items-center mt-4">
          More info <i className="fas fa-arrow-circle-right ml-2"></i>
        </button>
      </div>
      <div className="bg-yellow-500 text-white rounded-lg p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-3xl font-bold">5</h3>
          <p>Total Course</p>
        </div>
        <button className="text-sm text-white flex items-center mt-4">
          More info <i className="fas fa-arrow-circle-right ml-2"></i>
        </button>
      </div>
      <div className="bg-red-500 text-white rounded-lg p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-3xl font-bold">4</h3>
          <p>Total Subject</p>
        </div>
        <button className="text-sm text-white flex items-center mt-4">
          More info <i className="fas fa-arrow-circle-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default SummaryCards;
