"use client";
export default function DeleteUsers(props) {
  const userid = props.id;
  console.log("suraj", userid);
  const deleteuser = async () => {
    let result = await fetch(`http://localhost:3000/api/users/${userid}`, {
      method: "delete",
    });
    result = await result.json();
    if (result.success) {
      alert("User is deleted");
    }
  };

  return <button onClick={deleteuser}>Delete</button>;
}
