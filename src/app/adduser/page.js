"use client";
import { useState } from "react";

export default function addUser() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const addUser = async () => {
    try {
      let response = await fetch("http://localhost:3000/api/users", {
        method: "POST",
        body: JSON.stringify({ name, age, email }),
      });
      response = await response.json();
    } catch (error) {
      // console.log(data);
      console.log(error);
    }
  };
  return (
    <div>
      <h2>Add New User</h2>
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
      <button onClick={addUser}>Add New User</button>
    </div>
  );
}
