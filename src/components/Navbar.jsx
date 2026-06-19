import ThemeToggle from "./ThemeToggle";

function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h2>PaceWise AI</h2>
      </div>

      <div className="nav-right">
        <input
          className="search"
          placeholder="Search lessons..."
        />

        <span className="user-name">
          Harsh
        </span>

        <ThemeToggle />
      </div>
    </header>
  );
}

export default Navbar;