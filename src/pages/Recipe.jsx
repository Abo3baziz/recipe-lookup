import { Link, useLoaderData } from 'react-router';

export async function loader({ params }) {
  const apiKey = import.meta.env.VITE_API_KEY;
  const apiUrl = import.meta.env.VITE_API_QUERY_BY_ID_URL;

  const res = await fetch(`${apiUrl}/${params.id}/ingredientWidget.json`, {
    headers: { 'x-api-Key': apiKey },
  });

  if (!res.ok) {
    throw new Response('Failed to fetch data', { status: res.status });
  }
  return {
    response: await res.json(),
    item: { name: params.name, img: params.imgUrl },
  };
}

function Recipe() {
  const data = useLoaderData();
  return (
    <div>
      <img src={data.item.img} alt={data.item.name} />
      <h1>Recipe Name: {data.item.name}</h1>
      <h1>Ingrediants: {}</h1>
      <Link to={'/'}>Close</Link>
    </div>
  );
}

export default Recipe;
