import { useState } from 'react'
import './AttendanceList.css'

function AttendanceList({ students, onUpdateAttendance, onDeleteAttendance, onRefresh }) {
  const [filter, setFilter] = useState('all') // all, present, absent, late
  const [searchTerm, setSearchTerm] = useState('')

  // Filter students based on attendance status and search term
  const filteredStudents = students.filter(student => {
    const matchesFilter = filter === 'all' || student.status === filter
    const matchesSearch = searchTerm === '' || 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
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

  // Export data to CSV
  const exportToCSV = () => {
    const headers = ['Student ID', 'Name', 'Date', 'Status']
    const csvContent = [
      headers.join(','),
      ...filteredStudents.map(student => 
        [student.studentId, student.name, new Date(student.date).toLocaleDateString(), student.status]
          .map(field => `"${field}"`)
          .join(',')
      )
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `attendance_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="attendance-list">
      <div className="attendance-header">
        <h2>Attendance Records</h2>
        <div className="attendance-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm('')}
              >
                ✕
              </button>
            )}
          </div>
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
          <button className="export-btn" onClick={exportToCSV} disabled={filteredStudents.length === 0}>
            Export CSV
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
