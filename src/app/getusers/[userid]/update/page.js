"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
export default function updateUser() {
  let { userid } = useParams();
  console.log(userid);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  useEffect(() => {
    getUserDeatials();
  }, []);

  const getUserDeatials = async () => {
    let response = await fetch(`http://localhost:3000/api/users/${userid}`);
    let data = await response.json();
    console.log(data);
    setName(data.result.name);
    setAge(data.result.age);
    setEmail(data.result.email);
  };
  const updateDetails = async () => {
    let result = await fetch(`http://localhost:3000/api/users/${userid}`, {
      method: "PUT",
      body: JSON.stringify({ name, age, email }),
    });
    result = await result.json();
    console.log(result);
    if (result.success) {
      alert("Information Updated");
    } else {
      alert("Information is incorrect");
    }
  };
  return (
    <div>
      <h1>Update User Details</h1>
      <input
        type="text"
        value={name}
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />
      <input
        type="number"
        placeholder="Enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br />
      <br />
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />
      <button onClick={updateDetails}>Add New User</button>
    </div>
  );
}
