import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { toast } from 'react-toastify';

// Generate or get a persistent user ID
const USER_KEY = 'ce_userId';
function ensureUserId() {
  let userId = localStorage.getItem(USER_KEY);
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).slice(2, 9);
    localStorage.setItem(USER_KEY, userId);
  }
  return userId;
}

export default function CourseCatalog() {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const userId = ensureUserId();

  // Fetch all courses
  useEffect(() => {
    fetchCourses();
    fetchEnrollments();
  }, []);

  async function fetchCourses() {
    try {
      setLoading(true);
      const res = await api.get('/api/courses'); // no newline here
      setCourses(res.data);
    } catch (err) {
      toast.error('Failed to fetch courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchEnrollments() {
    try {
      const res = await api.get(`/api/enroll/${userId}`); // no newline
      const ids = new Set(res.data.map(e => e.courseId));
      setEnrolledIds(ids);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleEnroll(courseId) {
    try {
      if (!courseId) return toast.error('Invalid course ID');

      const res = await api.post('/api/enroll', { userId, courseId });
      toast.success(res.data.message || 'Enrolled successfully');

      setEnrolledIds(prev => new Set(prev).add(courseId));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Enrollment failed');
      console.error(err);
    }
  }

  if (loading) return <p>Loading courses...</p>;

  return (
    <div>
      <h2>Course Catalog</h2>
      <p>User ID: <code>{userId}</code></p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {courses.map(course => (
          <div key={course.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, width: 300 }}>
            <h3>{course.title}</h3>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <button
              onClick={() => handleEnroll(course.id)}
              disabled={enrolledIds.has(course.id)}
            >
              {enrolledIds.has(course.id) ? 'Enrolled' : 'Enroll'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
