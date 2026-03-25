import React from "react";

const ShowData = ({ max }) => {
  return (
    <div style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px",
      borderRadius: "8px"
    }}>
      <h3>{max.title}</h3>
      <p>Price: ₹{max.price}</p>
      <p>{max.description}</p>
    </div>
  );
};

export default ShowData;