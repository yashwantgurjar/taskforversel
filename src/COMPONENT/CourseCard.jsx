import React from 'react';

export default function CourseCard({ course, onEnroll, enrolled }) {
  if (!course) return null;

  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, width: 300, marginBottom: 12 }}>
      <h3>{course.title}</h3>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <button
        onClick={() => onEnroll(course.id)}
        disabled={enrolled}
      >
        {enrolled ? 'Enrolled' : 'Enroll'}
      </button>
    </div>
  );
}

