import { useState, useEffect } from "react";

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [id, setId] = useState(null);
  useEffect(() => {
    const getComments = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/comments?postId=1", {
          method: "GET",
        });

        const result = await res.json();
        setComments(result);
        setId(result.length + 2);
        console.log(result);
      } catch (error) {
        console.log(error);
      }
    };

    getComments();
  }, []);

  return (
    <div
      style={{
        maxWidth: "",
        minHeight: "600px",
        borderRadius: "20px",
        padding: "5px 18px",
        margin: "0 auto",
        backgroundColor: "#1f2027",
        color: "#fff",
      }}
    >
      <div>
        <h2>Comments</h2>

        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.target);
            data.append("postId", 1);
            console.log(comments.length);
            data.append("id", id);
            const formData = Object.fromEntries(data);
            if (!formData.body || !formData.name || !formData.email) {
              alert("Please enter all field");
              return;
            }
            const newComments = [...comments];
            newComments.unshift(formData);
            setComments(newComments);
            setId(id + 1);
          }}
          style={{ position: "relative", minHeight: "230px" }}
          action=""
        >
          <input
            style={{
              backgroundColor: "inherit",
              border: "none",
              outline: "none",
              color: "#f3f3f3",
              display: "block",
              width: "100%",
              padding: "15px",
              margin: "0 -18px",
            }}
            type="text"
            name="name"
            placeholder="Write your name"
          />
          <div style={{ backgroundColor: "#ccc", height: "0.5px", margin: "0 -18px" }}></div>
          <input
            style={{
              backgroundColor: "inherit",
              border: "none",
              outline: "none",
              color: "#f3f3f3",
              display: "block",
              width: "100%",
              padding: "15px",
              margin: "0 -18px",
            }}
            type="email"
            name="email"
            placeholder="Write your email"
          />
          <div style={{ backgroundColor: "#ccc", height: "0.5px", margin: "0 -18px" }}></div>
          <input
            style={{
              backgroundColor: "inherit",
              border: "none",
              outline: "none",
              color: "#f3f3f3",
              display: "block",
              width: "100%",
              padding: "15px",
              margin: "0 -18px",
            }}
            type="text"
            name="body"
            placeholder="Write your comment"
          />
          <div style={{ backgroundColor: "#ccc", height: "0.5px", margin: "0 -18px" }}></div>
          <button
            style={{
              position: "absolute",
              bottom: "0",
              right: "0",
              display: "block",
              width: "100px",
              minHeight: "40px",
              borderRadius: "10px",
              cursor: "pointer",
              border: "none",
              backgroundColor: "#ccc",
            }}
          >
            Comment
          </button>
        </form>
      </div>

      <div style={{ height: "calc(450px - 143px)", padding: "15px 0", overflow: "auto", marginTop: "20px" }}>
        {comments.map((cmt) => {
          return (
            <div
              key={+cmt.id}
              style={{
                marginBottom: "35px",
                display: "flex",
                gap: "20px",
                alignItems: "center",
                fontSize: "14px",
              }}
            >
              <div
                style={{
                  width: "80px",
                  maxWidth: "100%",
                  height: "80px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: "0",
                }}
              >
                <img
                  style={{ border: "1px solid red", width: "100%", height: "100%", objectFit: "cover" }}
                  src={`https://ui-avatars.com/api/?name=${cmt.name}&background=random`}
                  alt=""
                />
              </div>
              <div>
                <p>
                  {cmt.name} <span style={{ color: "#ccc", fontSize: "11px" }}>{cmt.email}</span>
                </p>
                <p style={{ color: "#d4d4db" }}>{cmt.body}</p>
                <p style={{ color: "#8d8d94" }}>10 minutes ago</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Comments;
