export async function getData(id) {
  const data = await fetch(`http://localhost:3000/api/users/${id}`);
  const getUsersData = await data.json();
  return getUsersData.result;
}

export default async function Page({ params }) {
  console.log(params);
  const { userid } = await params;

  const getUsers = await getData(userid);
  return (
    <div>
      <h1>User Details </h1>

      <p>{getUsers.name}</p>
      <p>{getUsers.age}</p>

      <p>{getUsers.city}</p>
      <p>{getUsers.email}</p>
    </div>
  );
}
