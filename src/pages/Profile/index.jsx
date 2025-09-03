import { useState, useEffect } from "react";

const Profile = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users/1", {
          method: "GET",
        });
        const result = await res.json();
        console.log(result);

        setData(result); // async, run in the last sec
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);
  return (
    <>
      {!data ? (
        <img
          style={{ marginLeft: "auto", marginRight: "auto", display: "block" }}
          src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif"
          alt=""
        />
      ) : (
        <div
          style={{
            backgroundColor: "#ccc",
            width: "400px",
            maxWidth: "100%",
            minHeight: "550px",
            marginLeft: "auto",
            marginRight: "auto",
            borderRadius: "12px",
            marginTop: "50px",
            display: "flex",
            flexDirection: "column",
            border: "1px solid #000",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "160px",
              maxWidth: "100%",
              height: "160px",
              backgroundColor: "red",
              position: "absolute",
              top: "60px",
              left: "50%",
              transform: "translate(-50%, 0)",
              borderRadius: "50%",
              overflow: "hidden",
            }}
          >
            <img
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQevRvDobkg5KIs_paumfBgU5smn4-gD5JT2zyTih3ZgLaho23pBzo_yhAI_YRs920Fvv-e-UdGSGa-DcLDWGECyQ"
              alt="avatar"
            />
          </div>
          <div style={{ backgroundColor: "#2a97d2", flex: "1" }}></div>
          <div style={{ backgroundColor: "#fff", flex: "1" }}>
            <div style={{ marginTop: "120px", textAlign: "center", fontSize: "30px" }}>
              {data.name} ({data.username})
            </div>
            <div style={{ marginTop: "15px", textAlign: "center", fontSize: "16px" }}>
              {data.address.suite}, {data.address.street}, {data.address.city}
            </div>
            <div
              style={{
                marginTop: "30px",
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                padding: "20px 30px 0",
                fontSize: "14px",
              }}
            >
              <div>
                Email:{" "}
                <a
                  style={{ textDecoration: "none", color: "inherit", font: "inherit" }}
                  href="mailto:example@email.com"
                >
                  {data.email}
                </a>
              </div>
              <div>
                Phone:{" "}
                <a style={{ textDecoration: "none", color: "inherit", font: "inherit" }} href="tel:0912345678">
                  {data.phone}
                </a>
              </div>
              <div>
                Website:{" "}
                <a style={{ textDecoration: "none", color: "inherit", font: "inherit" }} href="">
                  {data.website}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;
