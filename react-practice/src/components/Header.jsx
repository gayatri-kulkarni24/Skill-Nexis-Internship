
function Header({ title }) {
  return (
    <header className="header">
      <h1>{title}</h1>

      <nav>
        <a href="#home">Home</a>
        <a href="#cards">Cards</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
