import { Link } from 'react-router';

function Navbar() {
  return (
    <nav className="bg-(--nav-bar) text-2xl text-center py-7 rounded-b-4xl">
      <ul>
        <li>
          <Link to={'/about'} className="hover:underline">
            About This App
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
