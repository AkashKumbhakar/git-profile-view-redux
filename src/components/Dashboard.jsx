import React from "react";
import { useSelector } from "react-redux";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  // useSelector((state) => console.log(state));
  const { isLoading, userData, repo, error } = useSelector(
    (state) => state.posts
  );
  console.log(userData);
  if (error) {
    alert("No Such User");
    navigate("/");
  }
  return (
    <div className="container">
      <h1>Github User Data</h1>

      <img src={userData.avatar_url} alt="" />
      <h3>
        Name : {userData.login} <br />
        Followers : {userData.followers}
      </h3>
      <p>Bio : {userData.bio}</p>
      <div>
        {repo.map((item) => (
          <Card style={{ width: "50rem" }} className="m-3" key={item.id}>
            <Card.Body>
              <Card.Title>{item.name}</Card.Title>

              <Card.Text>{item.description}</Card.Text>
              <p>
                Forks : {item.forks} &nbsp;&nbsp;&nbsp;&nbsp; Watchers :{" "}
                {item.watchers}
              </p>
              <a href={item.html_url}>View</a>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
