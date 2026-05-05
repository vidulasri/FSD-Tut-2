import './LoadingSkeleton.css'

function LoadingSkeleton() {
  return (
    <div className="loading-skeleton">
      <div className="skeleton-header">
        <div className="skeleton-title"></div>
        <div className="skeleton-controls">
          <div className="skeleton-search"></div>
          <div className="skeleton-filters">
            <div className="skeleton-filter"></div>
            <div className="skeleton-filter"></div>
            <div className="skeleton-filter"></div>
            <div className="skeleton-filter"></div>
          </div>
          <div className="skeleton-button"></div>
        </div>
      </div>
      
      <div className="skeleton-table">
        <div className="skeleton-table-header">
          <div className="skeleton-th"></div>
          <div className="skeleton-th"></div>
          <div className="skeleton-th"></div>
          <div className="skeleton-th"></div>
          <div className="skeleton-th"></div>
        </div>
        {[...Array(5)].map((_, index) => (
          <div key={index} className="skeleton-row">
            <div className="skeleton-td"></div>
            <div className="skeleton-td"></div>
            <div className="skeleton-td"></div>
            <div className="skeleton-td">
              <div className="skeleton-badge"></div>
            </div>
            <div className="skeleton-td">
              <div className="skeleton-actions">
                <div className="skeleton-select"></div>
                <div className="skeleton-btn"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Premium Morphing Loading Animation */}
      <div className="loading-morph-container">
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
      </div>
    </div>
  )
}

export default LoadingSkeleton
