import { useEffect, useState } from "react";
import API from "../../components/api";

function UserDetails() {
  const [userdata, setUserData] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const token=localStorage.getItem("token")
        const response = await API.get("/api/users/getusers",{
            header:{
                Authorization:`bearer ${token} `
            }
        });
        if (response.data.success === true) {
          setUserData(response.data.data);
        } else {
          console.log("there is no data");
        }
      } catch (error) {
        console.log(error.response.data);
      }
    };
    getData();
  }, []);

  return (
    <div className="dashboard-page min-h-screen bg-amber-100">
      <h1 className="text-2xl text-bold">This is admin dashboard</h1>
      <table className="border-2 border-black">
        <thead>
          <tr>
            <th className="px-4 py-3">S.no</th>
              <th className="px-4 py-3">User_id</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Age</th>
          </tr>
        </thead>
        <tbody >
          {userdata.map((user, index) => (
            <tr className="border-2 border-black border-b" key={user._id}>
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{user._id}</td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserDetails;