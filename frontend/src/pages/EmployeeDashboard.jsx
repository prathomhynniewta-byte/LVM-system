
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
    handleLeaveSubmit,
    leaveBalance,
    balanceLoading,
    balanceMessage
}) {

    const [activeMenu, setActiveMenu] = useState("Dashboard");

    // =================================
    // PAGINATION STATES
    // =================================

    const [currentPage, setCurrentPage] = useState(1);

    const recordsPerPage = 5;

    const totalApplications = applications?.length || 0;

    const totalPages = Math.ceil(
        totalApplications / recordsPerPage
    );

    const indexOfLastRecord = currentPage * recordsPerPage;

    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;

    const currentApplications = applications?.slice(
        indexOfFirstRecord,
        indexOfLastRecord
    ) || [];

    // =================================
    // LEAVE BALANCE FROM BACKEND
    // =================================

    const totalLeaveDays = leaveBalance?.totalLeaveDays ?? 30;

    const leaveDaysTaken = leaveBalance?.leaveDaysTaken ?? 0;

    const remainingLeaveDays = leaveBalance?.remainingLeaveDays ?? 30;

    const leavePercentage = totalLeaveDays > 0
        ? Math.min(
            100,
            (leaveDaysTaken / totalLeaveDays) * 100
        )
        : 0;

    // =================================
    // CHANGE PAGE
    // =================================

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // =================================
    // OPEN MENU
    // =================================

    const handleMenuChange = (menu) => {
        setActiveMenu(menu);

        if (menu === "History") {
            setCurrentPage(1);
        }
    };

    // =================================
    // RETURN
    // =================================

    return (

        <div className="employee-layout">

            {/* SIDEBAR */}

            <aside className="employee-sidebar">

                <p>Employee Menu</p>

                <button
                    className={
                        activeMenu === "Dashboard"
                            ? "sidebar-link active"
                            : "sidebar-link"
                    }
                    onClick={() => handleMenuChange("Dashboard")}
                >
                    1. Dashboard
                </button>

                <button
                    className={
                        activeMenu === "Leave Application"
                            ? "sidebar-link active"
                            : "sidebar-link"
                    }
                    onClick={() => handleMenuChange("Leave Application")}
                >
                    2. Leave Application
                </button>

                <button
                    className={
                        activeMenu === "History"
                            ? "sidebar-link active"
                            : "sidebar-link"
                    }
                    onClick={() => handleMenuChange("History")}
                >
                    3. History
                </button>

            </aside>


            {/* MAIN CONTENT */}

            <main className="employee-main">


                {/* =================================
                    EMPLOYEE DASHBOARD
                ================================= */}

                {activeMenu === "Dashboard" && (

                    <section>

                        <h1>Employee Dashboard</h1>

                        <p>
                            Welcome, {user?.name || "Employee"}!
                        </p>


                        {/* DASHBOARD CARDS */}

                        <div className="dashboard-cards">

                            <div className="dashboard-card">
                                <h3>Total Leave Days</h3>
                                <h2>{totalLeaveDays}</h2>
                            </div>

                            <div className="dashboard-card">
                                <h3>Leave Days Taken</h3>
                                <h2>{leaveDaysTaken}</h2>
                            </div>

                            <div className="dashboard-card">
                                <h3>Remaining Leave Days</h3>
                                <h2>{remainingLeaveDays}</h2>
                            </div>

                            <div className="dashboard-card">
                                <h3>Total Applications</h3>
                                <h2>{totalApplications}</h2>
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


                        {/* ANNUAL LEAVE BALANCE */}

                        <div className="leave-form-container">

                            <h2>Annual Leave Balance</h2>

                            {balanceLoading ? (

                                <p>Loading leave balance...</p>

                            ) : balanceMessage ? (

                                <p className="form-message">
                                    {balanceMessage}
                                </p>

                            ) : (

                                <>

                                    <p>
                                        {leaveDaysTaken} out of {totalLeaveDays} days used
                                    </p>

                                    {/* PROGRESS BAR */}

                                    <div
                                        style={{
                                            width: "100%",
                                            height: "15px",
                                            backgroundColor: "#e5e7eb",
                                            borderRadius: "20px",
                                            overflow: "hidden",
                                            margin: "15px 0"
                                        }}
                                    >

                                        <div
                                            style={{
                                                width: `${leavePercentage}%`,
                                                height: "100%",
                                                backgroundColor: "#2563eb",
                                                borderRadius: "20px",
                                                transition: "width 0.3s ease"
                                            }}
                                        />

                                    </div>

                                    <p>
                                        <strong>
                                            {remainingLeaveDays}
                                        </strong>
                                        {" "}leave days remaining
                                    </p>

                                    <p
                                        style={{
                                            color: "#777",
                                            fontSize: "13px"
                                        }}
                                    >
                                        Annual allowance for {leaveBalance?.year || new Date().getFullYear()}
                                    </p>

                                </>

                            )}

                        </div>

                    </section>

                )}


                {/* =================================
                    LEAVE APPLICATION
                ================================= */}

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
                                    max={remainingLeaveDays}
                                    placeholder="Enter number of days"
                                    value={days}
                                    onChange={(e) =>
                                        setDays(e.target.value)
                                    }
                                    required
                                />


                                <p style={{
                                    fontSize: "13px",
                                    color: "#777"
                                }}>
                                    Available leave days: {remainingLeaveDays}
                                </p>


                                <button
                                    type="submit"
                                    disabled={leaveLoading || balanceLoading}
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


                {/* =================================
                    LEAVE HISTORY
                ================================= */}

                {activeMenu === "History" && (

                    <section>

                        <h1>Leave History</h1>

                        <div className="applications-container">

                            {totalApplications > 0 ? (

                                <>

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

                                                {currentApplications.map((app) => (

                                                    <tr key={app._id}>

                                                        <td>
                                                            {app.leaveType}
                                                        </td>

                                                        <td>
                                                            {app.days}
                                                        </td>

                                                        <td>
                                                            {app.submittedAt
                                                                ? new Date(
                                                                    app.submittedAt
                                                                ).toLocaleDateString()
                                                                : "-"}
                                                        </td>

                                                        <td>

                                                            <span
                                                                className={`status ${(app.status || "Pending").toLowerCase()}`}
                                                            >
                                                                {app.status || "Pending"}
                                                            </span>

                                                        </td>

                                                    </tr>

                                                ))}

                                            </tbody>

                                        </table>

                                    </div>


                                    {/* PAGINATION */}

                                    <div className="pagination">

                                        <button
                                            onClick={() =>
                                                handlePageChange(currentPage - 1)
                                            }
                                            disabled={currentPage === 1}
                                        >
                                            Previous
                                        </button>


                                        <span>
                                            Page {currentPage} of {totalPages}
                                        </span>


                                        <button
                                            onClick={() =>
                                                handlePageChange(currentPage + 1)
                                            }
                                            disabled={currentPage === totalPages}
                                        >
                                            Next
                                        </button>

                                    </div>


                                    <p className="pagination-info">

                                        Showing {indexOfFirstRecord + 1} to{" "}
                                        {Math.min(
                                            indexOfLastRecord,
                                            totalApplications
                                        )}{" "}
                                        of {totalApplications} applications

                                    </p>

                                </>

                            ) : (

                                <p>Leave applications not found.</p>

                            )}

                        </div>

                    </section>

                )}

            </main>

        </div>

    );

}

export default EmployeeDashboard;
