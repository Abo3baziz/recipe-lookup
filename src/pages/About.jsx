export default function About() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-800">
      <p className="mb-6 text-lg text-center">
        Welcome to <span className="font-semibold">Recipe Explorer</span>, a web
        application designed to make discovering and organizing recipes simple
        and enjoyable. Whether you’re looking for a quick dinner idea, exploring
        new cuisines, or tracking nutrition, this app has you covered.
      </p>

      <h2 className="text-2xl font-semibold mb-3">✨ Features</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          🔍 <strong>Search Recipes</strong> by ingredients or keywords
        </li>
        <li>
          📊 <strong>View Nutrition Info</strong> instantly
        </li>
        <li>
          📌 <strong>Organize Recipes</strong> for easier cooking
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">🔗 Data Source</h2>
      <p className="mb-6">
        All recipe data is provided by the{' '}
        <span className="font-semibold">Spoonacular API</span>.
      </p>

      <h2 className="text-2xl font-semibold mb-3">👨‍💻 Developer</h2>
      <p className="mb-4">
        This project was built by{' '}
        <span className="font-semibold">Ahmed Aziz</span>, a front-end developer
        passionate about creating clean, useful, and user-friendly web
        applications.
      </p>

      <div className="space-x-4 text-blue-600">
        <a
          href="https://github.com/abo3baziz"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
