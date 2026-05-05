import { useState } from 'react'
import './AttendanceList.css'

function AttendanceList({ students, onUpdateAttendance, onDeleteAttendance, onRefresh }) {
  const [filter, setFilter] = useState('all') // all, present, absent, late

  // Filter students based on attendance status
  const filteredStudents = students.filter(student => {
    if (filter === 'all') return true
    return student.status === filter
  })

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return '#28a745'
      case 'absent':
        return '#dc3545'
      case 'late':
        return '#ffc107'
      default:
        return '#6c757d'
    }
  }

  // Get status text
  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'Present'
      case 'absent':
        return 'Absent'
      case 'late':
        return 'Late'
      default:
        return 'Unknown'
    }
  }

  // Handle status change
  const handleStatusChange = (studentId, newStatus) => {
    onUpdateAttendance(studentId, newStatus)
  }

  // Handle delete
  const handleDelete = (studentId) => {
    if (window.confirm('Are you sure you want to delete this attendance record?')) {
      onDeleteAttendance(studentId)
    }
  }

  return (
    <div className="attendance-list">
      <div className="attendance-header">
        <h2>Attendance Records</h2>
        <div className="attendance-controls">
          <div className="filter-buttons">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All ({students.length})
            </button>
            <button
              className={filter === 'present' ? 'active' : ''}
              onClick={() => setFilter('present')}
            >
              Present ({students.filter(s => s.status === 'present').length})
            </button>
            <button
              className={filter === 'absent' ? 'active' : ''}
              onClick={() => setFilter('absent')}
            >
              Absent ({students.filter(s => s.status === 'absent').length})
            </button>
            <button
              className={filter === 'late' ? 'active' : ''}
              onClick={() => setFilter('late')}
            >
              Late ({students.filter(s => s.status === 'late').length})
            </button>
          </div>
          <button className="refresh-btn" onClick={onRefresh}>
            Refresh
          </button>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="no-records">
          <p>No attendance records found</p>
        </div>
      ) : (
        <div className="attendance-table">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{new Date(student.date).toLocaleDateString()}</td>
                  <td>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(student.status) }}
                    >
                      {getStatusText(student.status)}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <select
                        value={student.status}
                        onChange={(e) => handleStatusChange(student._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                      </select>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AttendanceList
