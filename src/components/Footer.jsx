import { Link } from 'react-router';

function Footer() {
  return (
    <footer className="text-center text-2xl m-5">
      <h1>
        Powered by{' '}
        <Link
          to={'https://spoonacular.com/food-api'}
          className="text-blue-500 underline hover:text-blue-800"
        >
          Spoonacular API
        </Link>
      </h1>
    </footer>
  );
}

export default Footer;
