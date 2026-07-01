import Link from "next/link";
import DeleteUsers from "../utils/DeleteUsers";

export async function getData() {
  const data = await fetch("http://localhost:3000/api/users");
  const getUsersData = await data.json();
  return getUsersData;
}

export default async function getUsers() {
  const getUsers = await getData();
  return (
    <div>
      <h1>Users List</h1>
      <table border={1}>
        <thead>
          <tr>
            <td>User Id</td>
            <td>User Name</td>
            <td>User Age</td>
            <td>User City</td>
            <td>User Email</td>
            <td>Edit Here</td>
            <td>Delete User</td>
          </tr>
        </thead>
        <tbody>
          {getUsers.map((item) => (
            <tr key={item.id}>
              <td>
                <Link href={`getusers/${item.id}`}> {item.id}</Link>
              </td>
              <td> {item.name}</td>
              <td> {item.age}</td>
              <td> {item.city}</td>
              <td>{item.email}</td>
              <td>
                <Link href={`getusers/${item.id}/update`}>Edit</Link>
              </td>
              <td>
                <DeleteUsers id={item.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
