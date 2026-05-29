import React from "react";
 
const User = ({ Fname, Lname, Age, Occupation, Gender }) => {
  return (
    <div className="cards">
      <h2 className="text-amber-600">Users Datas</h2>
      <p>
        Name: {Fname} {Lname}
      </p>
      <p>Age: {Age}</p>
      <p>Occupation: {Occupation}</p>
      <p>Gender: {Gender}</p>
    </div>
  );
};

export default User;
