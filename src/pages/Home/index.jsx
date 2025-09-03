import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <h1 className="text-4xl text-center">Hi! Welcome to F8 React Day 35</h1>
      <ul className="flex flex-col gap-2 mt-2.5">
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/counter">
            counter
          </Link>
        </li>
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/todo">
            todo
          </Link>
        </li>
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/profile">
            profile
          </Link>
        </li>
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/products">
            products
          </Link>
        </li>
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/comments">
            comments
          </Link>
        </li>
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/weather">
            weather
          </Link>
        </li>
        <li className="bg-amber-100">
          <Link className="capitalize flex items-center px-4 min-h-20 " to="/buttons">
            buttons
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Home;
