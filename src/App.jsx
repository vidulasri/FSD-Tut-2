import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import AttendanceList from './components/AttendanceList'
import StatsDashboard from './components/StatsDashboard'
import LoadingSkeleton from './components/LoadingSkeleton'
import Toast from './components/Toast'
import { useToast } from './hooks/useToast'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { toasts, addToast, removeToast } = useToast()
  const parallaxRef = useRef(null)

  // API base URL
  const API_URL = 'http://localhost:5000/api/attendance'

  // Fetch attendance list
  const fetchAttendance = async () => {
    try {
      setLoading(true)
      const response = await axios.get(API_URL)
      setStudents(response.data)
      setError(null)
      addToast('Attendance data loaded successfully', 'success')
    } catch (err) {
      setError('Failed to fetch attendance data')
      console.error('Error fetching attendance:', err)
      addToast('Failed to fetch attendance data', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Update attendance status
  const updateAttendance = async (studentId, status) => {
    try {
      await axios.put(`${API_URL}/${studentId}`, { status })
      // Update local state instantly without page refresh
      setStudents(prevStudents =>
        prevStudents.map(student =>
          student._id === studentId ? { ...student, status } : student
        )
      )
      addToast(`Attendance updated to ${status}`, 'success')
    } catch (err) {
      setError('Failed to update attendance')
      console.error('Error updating attendance:', err)
      addToast('Failed to update attendance', 'error')
    }
  }

  // Delete attendance record
  const deleteAttendance = async (studentId) => {
    try {
      await axios.delete(`${API_URL}/${studentId}`)
      // Update local state instantly without page refresh
      setStudents(prevStudents =>
        prevStudents.filter(student => student._id !== studentId)
      )
      addToast('Attendance record deleted', 'success')
    } catch (err) {
      setError('Failed to delete attendance record')
      console.error('Error deleting attendance:', err)
      addToast('Failed to delete attendance record', 'error')
    }
  }

  // Parallax scrolling effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll('.parallax-element')
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fetch data on component mount
  useEffect(() => {
    fetchAttendance()
  }, [])

  return (
    <div className="app">
      {/* Particle System */}
      <div className="particles">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="particle"></div>
        ))}
      </div>
      
      {/* Additional Background Blobs */}
      <div className="app-blob-1"></div>
      <div className="app-blob-2"></div>
      <div className="app-blob-3"></div>
      
      <header className="app-header parallax-element" data-speed="0.3">
        <h1 className="gradient-text">Student Attendance System</h1>
        <p>Manage and track student attendance in real-time</p>
      </header>

      <main className="app-main parallax-element" data-speed="0.5">
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchAttendance}>Retry</button>
          </div>
        )}

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <>
            <StatsDashboard students={students} />
            <AttendanceList
              students={students}
              onUpdateAttendance={updateAttendance}
              onDeleteAttendance={deleteAttendance}
              onRefresh={fetchAttendance}
            />
          </>
        )}
        
        {/* Toast Notifications */}
        <div className="toast-container">
          {toasts.map(toast => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => removeToast(toast.id)}
              duration={toast.duration}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
