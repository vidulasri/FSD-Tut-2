import './StatsDashboard.css'

function StatsDashboard({ students }) {
  // Calculate statistics
  const totalStudents = students.length
  const presentStudents = students.filter(s => s.status === 'present').length
  const absentStudents = students.filter(s => s.status === 'absent').length
  const lateStudents = students.filter(s => s.status === 'late').length
  
  const attendanceRate = totalStudents > 0 ? Math.round((presentStudents / totalStudents) * 100) : 0

  const stats = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: '👥',
      color: '#667eea',
      bgColor: 'rgba(102, 126, 234, 0.1)',
      borderColor: '#667eea'
    },
    {
      title: 'Present',
      value: presentStudents,
      icon: '✅',
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: '#10b981'
    },
    {
      title: 'Absent',
      value: absentStudents,
      icon: '❌',
      color: '#ef4444',
      bgColor: 'rgba(239, 68, 68, 0.1)',
      borderColor: '#ef4444'
    },
    {
      title: 'Late',
      value: lateStudents,
      icon: '⏰',
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.1)',
      borderColor: '#f59e0b'
    },
    {
      title: 'Attendance Rate',
      value: `${attendanceRate}%`,
      icon: '📊',
      color: '#8b5cf6',
      bgColor: 'rgba(139, 92, 246, 0.1)',
      borderColor: '#8b5cf6'
    }
  ]

  return (
    <div className="stats-dashboard">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="stat-card"
            style={{
              '--stat-color': stat.color,
              '--stat-bg': stat.bgColor,
              '--stat-border': stat.borderColor
            }}
          >
            <div className="stat-icon">
              {stat.icon}
            </div>
            <div className="stat-content">
              <h3 className="stat-title">{stat.title}</h3>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatsDashboard
