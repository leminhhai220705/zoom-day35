import { Routes, Route } from "react-router";
import Home from "../../pages/Home";
import Counter from "../../pages/Counter";
import Todo from "../../pages/Todo";
import Profile from "../../pages/Profile";
import Products from "../../pages/Products";
import Weather from "../../pages/Weather";
import Buttons from "../../pages/Buttons";
import Comments from "../../pages/Comments";

const AppRoute = () => {
  const routes = [
    {
      path: "/",
      ele: <Home />,
    },

    {
      path: "/counter",
      ele: <Counter />,
    },

    {
      path: "/todo",
      ele: <Todo />,
    },

    {
      path: "/profile",
      ele: <Profile />,
    },

    {
      path: "/products",
      ele: <Products />,
    },

    {
      path: "/comments",
      ele: <Comments />,
    },

    {
      path: "/weather",
      ele: <Weather />,
    },

    {
      path: "/buttons",
      ele: <Buttons />,
    },
  ];
  return (
    <Routes>
      {routes.map((route, index) => (
        <Route key={index} path={route.path} element={route.ele} />
      ))}
    </Routes>
  );
};

export default AppRoute;
