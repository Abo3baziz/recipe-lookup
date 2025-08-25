import { Link } from 'react-router';

function Item({ img, name, id }) {
  return (
    <div className="rounded-3xl p-4 bg-(--card-bg) w-90 flex flex-col place-items-center">
      <img src={img} alt="recipe image" className="rounded-3xl mb-2.5" />
      <h1 className="text-center mb-2.5">{name}</h1>
      <Link
        to={`/recipe/${id}?name=${name}&imgUrl=${img}`}
        className="text-center w-80 bg-(--btn) rounded-3xl py-1 hover:bg-(--hover-btn) duration-100 hover:text-white"
      >
        Show Recipe
      </Link>
    </div>
  );
}

export default Item;
