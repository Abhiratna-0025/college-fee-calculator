// Top navigation/title bar for the application.

function Header() {
  return (
    <header className="app-header no-print">
      <div className="container header-content">
        <div>
          <h1 className="app-title">College Fee Payment Calculator</h1>
          <p className="app-subtitle">
            Calculate semester fees, apply scholarships, and generate printable receipts
          </p>
        </div>
        <span className="header-badge">Academic Year 2026–27</span>
      </div>
    </header>
  );
}

export default Header;
