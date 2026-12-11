
import { useState } from "react";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

function App() {
  const [page, setPage] = useState("home");

  // LOGIN STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // REGISTRATION STATES
  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // AUTHENTICATION
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");

  // GENERAL STATES
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // EMPLOYEE STATES
  const [leaveType, setLeaveType] = useState("");
  const [days, setDays] = useState("");
  const [applications, setApplications] = useState([]);
  const [leaveMessage, setLeaveMessage] = useState("");
  const [leaveLoading, setLeaveLoading] = useState(false);

  // ADMIN STATES
  const [adminApplications, setAdminApplications] = useState([]);
  const [adminMessage, setAdminMessage] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);

  // LOAD EMPLOYEE LEAVES
  const loadMyLeaves = async (authToken) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/leaves/my",
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load applications");
      }

      setApplications(data);
    } catch (error) {
      setLeaveMessage(error.message);
    }
  };

  // LOAD ALL LEAVES FOR ADMIN
  const loadAdminLeaves = async (authToken) => {
    setAdminLoading(true);
    setAdminMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/leaves",
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load applications");
      }

      setAdminApplications(data);
    } catch (error) {
      setAdminMessage(error.message);
    } finally {
      setAdminLoading(false);
    }
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (
        !data.user ||
        !data.token ||
        !["admin", "employee"].includes(data.user.role)
      ) {
        throw new Error("Invalid login response or user role");
      }

      setUser(data.user);
      setToken(data.token);

      if (data.user.role === "admin") {
        setPage("admin");
        await loadAdminLeaves(data.token);
      } else {
        setPage("employee");
        await loadMyLeaves(data.token);
      }

      setEmail("");
      setPassword("");

    } catch (error) {
      setMessage(error.message || "Cannot connect to server.");
    } finally {
      setLoading(false);
    }
  };

  // REGISTER EMPLOYEE
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (registerPassword.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (registerPassword !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: registerEmail.trim(),
            password: registerPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setMessage("Registration successful! Please login.");

      setName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setConfirmPassword("");

    } catch (error) {
      setMessage(error.message || "Cannot connect to server.");
    } finally {
      setLoading(false);
    }
  };

  // SUBMIT LEAVE
  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    setLeaveMessage("");
    setLeaveLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/leaves",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            leaveType,
            days: Number(days),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Leave submission failed");
      }

      setLeaveMessage("Leave application submitted successfully!");

      setLeaveType("");
      setDays("");

      await loadMyLeaves(token);

    } catch (error) {
      setLeaveMessage(error.message || "Could not submit application.");
    } finally {
      setLeaveLoading(false);
    }
  };

  // APPROVE OR REJECT LEAVE
  const updateLeaveStatus = async (id, status) => {
    setAdminMessage("");
    setAdminLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/leaves/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update status");
      }

      setAdminMessage(
        `Application ${status.toLowerCase()} successfully!`
      );

      await loadAdminLeaves(token);

    } catch (error) {
      setAdminMessage(error.message);
    } finally {
      setAdminLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    setUser(null);
    setToken("");
    setPage("home");

    setApplications([]);
    setAdminApplications([]);

    setMessage("");
    setLeaveMessage("");
    setAdminMessage("");
    setLeaveType("");
    setDays("");
  };

  // CHANGE PAGE
  const changePage = (newPage) => {
    setPage(newPage);
    setMessage("");
  };

  // EMPLOYEE COUNTS
  const pendingCount = applications.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedCount = applications.filter(
    (item) => item.status === "Approved"
  ).length;

  // ADMIN COUNTS
  const adminPendingCount = adminApplications.filter(
    (item) => item.status === "Pending"
  ).length;

  const adminApprovedCount = adminApplications.filter(
    (item) => item.status === "Approved"
  ).length;

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

        <h2 className="logo">LVM</h2>

        <nav>
          {user ? (
            <button onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <button onClick={() => changePage("home")}>
                Home
              </button>

              <button onClick={() => changePage("login")}>
                Login
              </button>

              <button onClick={() => changePage("register")}>
                Register
              </button>
            </>
          )}
        </nav>

      </header>

      {/* HOME */}
      {page === "home" && (
        <Home
          onLogin={() => changePage("login")}
        />
      )}

      {/* LOGIN */}
      {page === "login" && (
        <Login
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          handleLogin={handleLogin}
          loading={loading}
          message={message}
          onRegister={() => changePage("register")}
        />
      )}

      {/* REGISTER */}
      {page === "register" && (
        <Register
          name={name}
          setName={setName}
          registerEmail={registerEmail}
          setRegisterEmail={setRegisterEmail}
          registerPassword={registerPassword}
          setRegisterPassword={setRegisterPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          handleRegister={handleRegister}
          loading={loading}
          message={message}
          onLogin={() => changePage("login")}
        />
      )}

      {/* ADMIN DASHBOARD */}
      {page === "admin" && user?.role === "admin" && (
        <AdminDashboard
          user={user}
          adminApplications={adminApplications}
          adminPendingCount={adminPendingCount}
          adminApprovedCount={adminApprovedCount}
          adminMessage={adminMessage}
          adminLoading={adminLoading}
          updateLeaveStatus={updateLeaveStatus}
          loadAdminLeaves={loadAdminLeaves}
          token={token}
        />
      )}

      {/* EMPLOYEE DASHBOARD */}
      {page === "employee" && user?.role === "employee" && (
        <EmployeeDashboard
          user={user}
          applications={applications}
          pendingCount={pendingCount}
          approvedCount={approvedCount}
          leaveType={leaveType}
          setLeaveType={setLeaveType}
          days={days}
          setDays={setDays}
          leaveMessage={leaveMessage}
          leaveLoading={leaveLoading}
          handleLeaveSubmit={handleLeaveSubmit}
        />
      )}

      {/* FOOTER */}
      <footer>
        © 2026 LVM - Leave Management System
      </footer>

    </div>
  );
}

export default App;
