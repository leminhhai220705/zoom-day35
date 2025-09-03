import { useState, useEffect } from "react";

const Products = () => {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [modalState, setModalState] = useState(false);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12", {
          method: "GET",
        });
        const result = await res.json();
        setPosts(result);
        console.log(result);
      } catch (error) {
        console.log(error);
      }
    };

    getPosts();
  }, []);

  return (
    <div>
      {/* Grid container */}
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gridAutoRows: "minmax(300px, auto)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {posts.map((post) => (
          <div className="post-item border border-blue-500 rounded-xl p-8" key={post.id} data-id={post.id}>
            <p>{post.id}</p>
            <h2 className="min-h-[120px] text-lg font-semibold">{post.title}</h2>
            <p>{post.body.slice(0, 100)} ...</p>

            <button
              className="block w-full h-10 rounded-md border-none outline-none cursor-pointer bg-blue-500 text-white mt-4 hover:bg-blue-600 transition"
              onClick={(e) => {
                e.stopPropagation();
                const id = +e.target.closest(".post-item").dataset.id;
                const postTarget = posts.find((ps) => ps.id === id);
                setContent(postTarget.body);
                setModalState(true);
                document.body.style.overflow = "hidden";
              }}
            >
              See Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      <div
        className={`fixed top-0 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ease-in-out ${
          modalState ? "scale-100 visible opacity-100" : "scale-0 invisible opacity-0"
        }`}
      >
        <Modal content={content} setModalState={setModalState} />
      </div>
    </div>
  );
};

const Modal = ({ content, setModalState }) => {
  useEffect(() => {
    const closeModal = (e) => {
      if (e.target.closest(".modal")) return;
      setModalState(false);
      document.body.style.overflow = "";
    };

    document.addEventListener("click", closeModal);

    return () => {
      document.removeEventListener("click", closeModal);
    };
  }, []);

  return (
    <div className="modal w-80 min-h-[320px] border border-red-500 rounded-xl p-16 bg-white relative mx-auto mt-12">
      <button
        className="absolute top-6 right-9 w-8 h-8 rounded-full border-none text-xl cursor-pointer flex items-center justify-center"
        onClick={() => {
          setModalState(false);
          document.body.style.overflow = "";
        }}
      >
        x
      </button>
      <h2 className="text-2xl mb-4">Full Details ^_^</h2>
      <p className="text-lg">{content}</p>
    </div>
  );
};

export default Products;
