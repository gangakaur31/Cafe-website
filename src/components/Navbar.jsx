import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="navbar-brand">Lumina Cafe</div>
      <ul className="navbar-links">
        <li><a href="#espresso">Espresso</a></li>
        <li><a href="#signatures">Signatures</a></li>
        <li><a href="#pastries">Pastries</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
