import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="header-bg">
      <div className="container header-flex">
        <Link to="/" className="header-link">Online Bookstore</Link>
        <ul className="header-nav header-nav-list">
          <li><Link to="/" className="header-nav-link">Home</Link></li>
          <li><Link to="/about" className="header-nav-link">About</Link></li>
          <li><Link to="/features" className="header-nav-link">Features</Link></li>
          <li><Link to="/contact" className="header-nav-link">Contact</Link></li>
        </ul>
        {/* Mobile menu toggle can be added here */}
      </div>
    </nav>
  );
}

export default Header;