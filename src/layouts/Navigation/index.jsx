import { NavLink } from "react-router";

const Navigation = () => {
  const paths = [
    {
      name: "Home",
      path: "/",
    },

    {
      name: "Counter",
      path: "/counter",
    },

    {
      name: "Todo",
      path: "/todo",
    },

    {
      name: "Profile",
      path: "/profile",
    },

    {
      name: "Products",
      path: "/products",
    },

    {
      name: "Comments",
      path: "/comments",
    },

    {
      name: "Weather",
      path: "/weather",
    },

    {
      name: "Buttons",
      path: "/buttons",
    },
  ];

  return (
    <nav>
      <ul className="flex justify-around h-16 min-h-16 bg-blue-600/80 text-gray-300/60">
        {paths.map((pth, index) => (
          <li className="leading-16 cursor-pointer" key={index}>
            <NavLink className={({ isActive }) => `${isActive ? "text-white" : ""} block px-9`} to={pth.path}>
              {pth.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
