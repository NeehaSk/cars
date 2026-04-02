import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import "./UsersManagement.css";

function UsersManagement() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(data);
    };

    fetchUsers();
  }, []);

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.role === "customer").length;
  const admins = users.filter(u => u.role === "admin").length;

  return (
    <div className="users-page">
      <div className="users-header">
        <h1>Users Management</h1>
        <p>Monitor registered users and access roles</p>
      </div>

      {/* ===== STATS ===== */}
      <div className="users-stats">
        <div className="stat-box">
          <h4>Total Users</h4>
          <span>{totalUsers}</span>
        </div>

        <div className="stat-box">
          <h4>Customers</h4>
          <span>{activeUsers}</span>
        </div>

        <div className="stat-box">
          <h4>Admins</h4>
          <span>{admins}</span>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">
                  No users found
                </td>
              </tr>
            )}

            {users.map(user => (
              <tr key={user.id}>
                <td>{user.name || "—"}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`role ${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  {user.createdAt?.toDate
                    ? user.createdAt.toDate().toLocaleDateString()
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersManagement;
