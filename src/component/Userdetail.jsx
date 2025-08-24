import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "antd";
const UserDetail = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then((res) => res.json())
        .then((data) => setUser(data));
    };
    fetchUser();
  }, [userId]);


  return (
    <div style={{ padding: "2rem" }}>
      <h2>User detail</h2>
      {!user ? (
        <p>Loading...</p>
      ) : (
        <>
          <p>
            <strong>ID:</strong> {user.id}
          </p>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Address:</strong> {user.address.street},{" "}
            {user.address.suite}, {user.address.city}, {user.address.zipcode},{" "}
            {user.address.geo.lat}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Website:</strong> {user.website}
          </p>
          <p>
            <strong>Company:</strong> {user.company.name}, {user.company.catchPhrase}, {user.company.bs}
          </p>
        </>
      )}
      <Button type="default" onClick={() => navigate("/userlist")}>
        Back to user list
      </Button>
    </div>
  );
}
export default UserDetail;