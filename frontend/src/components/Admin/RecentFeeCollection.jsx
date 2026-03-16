import React from 'react';
import './RecentFeeCollection.css';

const RecentFeeCollection = () => {
  const fees = [
    { id: 1, student: 'John Doe', amount: 500, date: '2024-07-20' },
    { id: 2, student: 'Jane Smith', amount: 450, date: '2024-07-19' },
    { id: 3, student: 'Peter Jones', amount: 550, date: '2024-07-18' },
  ];

  return (
    <div className="recent-fees">
      <h3>Recent Fee Collection</h3>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {fees.map(fee => (
            <tr key={fee.id}>
              <td>{fee.student}</td>
              <td>${fee.amount}</td>
              <td>{fee.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentFeeCollection;
