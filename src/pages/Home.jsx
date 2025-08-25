import { Form, useActionData, useNavigation } from 'react-router';
import Recipe from '../components/Recipe';

export async function action({ request }) {
  const formData = await request.formData();
  const query = formData.get('query');

  const apiKey = import.meta.env.VITE_API_KEY;
  const apiUrl = import.meta.env.VITE_API_URL;

  const res = await fetch(`${apiUrl}?query=${query}&number=5`, {
    headers: { 'x-api-Key': apiKey },
  });

  if (!res.ok) {
    throw new Response('Failed to fetch data', { status: res.status });
  }
  return res.json();
}

function Home() {
  const data = useActionData();
  return (
    <div className="flex flex-col w-full px-50 my-10">
      <div className="h-full">
        <Form method="post">
          <input
            type="text"
            name="query"
            placeholder="Search Your Favorite Meal"
            className="bg-(--input-color) rounded-[50px] w-[-webkit-fill-available] px-5 py-2 mt-5"
          />
        </Form>
      </div>
      {data && data.results && (
        <ul className="grid grid-cols-2 gap-10 mt-5 place-items-center">
          {data.results.map((r) => (
            <Recipe key={r.id} name={r.title} img={r.image} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
