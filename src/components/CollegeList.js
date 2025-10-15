import React from 'react';
import './CollegeList.css';

const CollegeList = ({ colleges, fetchColleges, setEditingCollege }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/colleges/${id}`, { method: 'DELETE' });
      fetchColleges();
    } catch (error) {
      console.error('Error deleting college:', error);
    }
  };

  return (
    <div className="college-list-container">
      <h2>College Records</h2>
      {colleges.length === 0 ? (
        <p className="no-data">No colleges available.</p>
      ) : (
        <div className="college-grid">
          {colleges.map((college) => (
            <div key={college.id} className="college-card">
              <div className="college-details">
                <h3>{college.name}</h3>
                <p><strong>Location:</strong> {college.location}</p>
                <p><strong>University:</strong> {college.university}</p>
                <p><strong>Principal:</strong> {college.principalName}</p>
                <p><strong>Established:</strong> {college.establishedYear}</p>
                <p><strong>Students:</strong> {college.studentCount}</p>
                <p><strong>Accreditation:</strong> {college.accreditation}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCollege(college)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(college.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CollegeList;