

import { useState } from "react";

function EmployeeDashboard({
    user,
    applications,
    pendingCount,
    approvedCount,
    leaveType,
    setLeaveType,
    days,
    setDays,
    leaveMessage,
    leaveLoading,
    handleLeaveSubmit
}) {
    const [activeMenu, setActiveMenu] = useState("Dashboard");

    return (
        <div className="employee-layout">

            {/* Sidebar */}
            <aside className="employee-sidebar">
                <p>Employee Menu</p>

                <button
                    className={
                        activeMenu === "Dashboard"
                            ? "sidebar-link active"
                            : "sidebar-link"
                    }
                    onClick={() => setActiveMenu("Dashboard")}
                >
                    1. Dashboard
                </button>

                <button
                    className={
                        activeMenu === "Leave Application"
                            ? "sidebar-link active"
                            : "sidebar-link"
                    }
                    onClick={() => setActiveMenu("Leave Application")}
                >
                    2. Leave Application
                </button>

                <button
                    className={
                        activeMenu === "History"
                            ? "sidebar-link active"
                            : "sidebar-link"
                    }
                    onClick={() => setActiveMenu("History")}
                >
                    3. History
                </button>
            </aside>

            {/* Main Content */}
            <main className="employee-main">

                {/* Dashboard */}
                {activeMenu === "Dashboard" && (
                    <section>
                        <h1>Employee Dashboard</h1>

                        <p>
                            Welcome, {user?.name || "Employee"}!
                        </p>

                        <div className="dashboard-cards">

                            <div className="dashboard-card">
                                <h3>Total Applications</h3>
                                <h2>{applications?.length || 0}</h2>
                            </div>

                            <div className="dashboard-card">
                                <h3>Pending Applications</h3>
                                <h2>{pendingCount}</h2>
                            </div>

                            <div className="dashboard-card">
                                <h3>Approved Applications</h3>
                                <h2>{approvedCount}</h2>
                            </div>

                        </div>
                    </section>
                )}

                {/* Leave Application */}
                {activeMenu === "Leave Application" && (
                    <section>
                        <h1>Leave Application</h1>

                        <div className="leave-form-container">
                            <form onSubmit={handleLeaveSubmit}>

                                <label>Leave Type</label>

                                <select
                                    value={leaveType}
                                    onChange={(e) =>
                                        setLeaveType(e.target.value)
                                    }
                                    required
                                >
                                    <option value="">
                                        Select Leave Type
                                    </option>
                                    <option value="Casual Leave">
                                        Casual Leave
                                    </option>
                                    <option value="Medical Leave">
                                        Medical Leave
                                    </option>
                                    <option value="Maternity Leave">
                                        Maternity Leave
                                    </option>
                                </select>

                                <label>Number of Days</label>

                                <input
                                    type="number"
                                    min="1"
                                    placeholder="Enter number of days"
                                    value={days}
                                    onChange={(e) =>
                                        setDays(e.target.value)
                                    }
                                    required
                                />

                                <button
                                    type="submit"
                                    disabled={leaveLoading}
                                >
                                    {leaveLoading
                                        ? "Submitting..."
                                        : "Submit Application"}
                                </button>

                                {leaveMessage && (
                                    <p className="form-message">
                                        {leaveMessage}
                                    </p>
                                )}

                            </form>
                        </div>
                    </section>
                )}

                {/* History */}
                {activeMenu === "History" && (
                    <section>
                        <h1>Leave History</h1>

                        <div className="applications-container">
                            {applications?.length > 0 ? (
                                <div className="table-wrapper">
                                    <table className="applications-table">
                                        <thead>
                                            <tr>
                                                <th>Leave Type</th>
                                                <th>Days</th>
                                                <th>Submitted Date</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {applications.map((app) => (
                                                <tr key={app._id}>
                                                    <td>{app.leaveType}</td>
                                                    <td>{app.days}</td>
                                                    <td>
                                                        {app.submittedAt
                                                            ? new Date(
                                                                app.submittedAt
                                                            ).toLocaleDateString()
                                                            : "-"}
                                                    </td>
                                                    <td>
                                                        <span className={`status ${(app.status || "Pending").toLowerCase()}`}>
                                                                {app.status || "Pending"}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p> leave applications not found.</p>
                            )}
                        </div>
                    </section>
                )}

            </main>
        </div>
    );
}

export default EmployeeDashboard;
