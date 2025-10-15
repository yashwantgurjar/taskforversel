import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Link } from 'react-router-dom';

const USER_KEY = 'ce_userId';
const userId = localStorage.getItem(USER_KEY);

export default function Dashboard() {
  const [enrollments, setEnrollments] = useState([]);
  const [coursesMap, setCoursesMap] = useState({});

  useEffect(() => {
    fetchEnrollments();
    fetchCourses();
  }, []);

  async function fetchEnrollments() {
    if (!userId) return;
    try {
      const res = await api.get(`/api/enroll/${userId}`);
      setEnrollments(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchCourses() {
    try {
      const res = await api.get('/api/courses');
      const map = {};
      res.data.forEach(c => (map[c.id] = c));
      setCoursesMap(map);
    } catch (err) {
      console.error(err);
    }
  }

  if (!userId) return <p>No user found. Go to Catalog first.</p>;

  return (
    <div>
      <h2>My Dashboard</h2>
      <p>Total courses enrolled: {enrollments.length}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {enrollments.map(e => {
          const course = coursesMap[e.courseId];
          return (
            <div key={e._id} style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
              <h3>{course ? course.title : e.courseId}</h3>
              <p>Enrolled at: {new Date(e.enrolledAt).toLocaleString()}</p>
              <button>
                <Link to="/">Continue Learning</Link>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

