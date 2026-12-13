
import { useState, useEffect } from "react";

function AdminDashboard({
  user,
  adminApplications,
  adminPendingCount,
  adminApprovedCount,
  adminMessage,
  adminLoading,
  updateLeaveStatus,
  loadAdminLeaves,
  token
}) {
  const [activeSection, setActiveSection] = useState("dashboard");

  // HISTORY PAGINATION
  const [historyPage, setHistoryPage] = useState(1);
  const historyPerPage = 5;

  // FILTER PENDING APPLICATIONS
  const pendingApplications = adminApplications.filter(
    (application) => application.status === "Pending"
  );

  // FILTER APPROVED AND REJECTED APPLICATIONS
  const historyApplications = adminApplications.filter(
    (application) =>
      application.status === "Approved" ||
      application.status === "Rejected"
  );

  // PAGINATION CALCULATIONS
  const totalHistoryPages = Math.ceil(
    historyApplications.length / historyPerPage
  );

  const indexOfLastHistory = historyPage * historyPerPage;
  const indexOfFirstHistory = indexOfLastHistory - historyPerPage;

  const currentHistoryApplications = historyApplications.slice(
    indexOfFirstHistory,
    indexOfLastHistory
  );

  // CORRECT PAGE WHEN HISTORY RECORDS CHANGE
  useEffect(() => {
    if (totalHistoryPages === 0) {
      setHistoryPage(1);
    } else if (historyPage > totalHistoryPages) {
      setHistoryPage(totalHistoryPages);
    }
  }, [historyPage, totalHistoryPages]);

  // REUSABLE APPLICATION TABLE
  const renderApplications = (applications, showActions) => (
    applications.length === 0 ? (
      <p>No applications found.</p>
    ) : (
      <div className="table-wrapper">

        <table className="applications-table">

          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Email</th>
              <th>Leave Type</th>
              <th>Days</th>
              <th>Submitted Date</th>
              <th>Status</th>
              {showActions && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (

              <tr key={application._id}>

                <td>
                  {application.employee?.name || "Unknown"}
                </td>

                <td>
                  {application.employee?.email || "Unknown"}
                </td>

                <td>{application.leaveType}</td>

                <td>{application.days}</td>

                <td>
                  {new Date(
                    application.submittedAt
                  ).toLocaleDateString()}
                </td>

                <td>
                  <span
                    className={`status ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </td>

                {showActions && (
                  <td>

                    <div className="admin-actions">

                      <button
                        className="approve-btn"
                        disabled={adminLoading}
                        onClick={() =>
                          updateLeaveStatus(
                            application._id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        disabled={adminLoading}
                        onClick={() =>
                          updateLeaveStatus(
                            application._id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>

                    </div>

                  </td>
                )}

              </tr>

            ))}
          </tbody>

        </table>

      </div>
    )
  );

  return (

    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

       

        <p className="sidebar-heading">
          ADMIN MENU
        </p>

        <button
          className={
            activeSection === "dashboard"
              ? "sidebar-link active"
              : "sidebar-link"
          }
          onClick={() => setActiveSection("dashboard")}
        >
          
          Dashboard
        </button>

        <button
          className={
            activeSection === "applications"
              ? "sidebar-link active"
              : "sidebar-link"
          }
          onClick={() => setActiveSection("applications")}
        >
          
          Leave Application

          <span className="sidebar-count">
            {adminPendingCount}
          </span>
        </button>

        <button
          className={
            activeSection === "history"
              ? "sidebar-link active"
              : "sidebar-link"
          }
          onClick={() => setActiveSection("history")}
        >
          
          History
        </button>

      </aside>


      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* TOPBAR */}
        <header className="admin-topbar">

          <div>
            <h2>Admin Panel</h2>
            <p>Welcome, {user.name}!</p>
          </div>

         

        </header>


        {/* MESSAGE */}
        {adminMessage && (
          <p className="form-message">
            {adminMessage}
          </p>
        )}


        {/* ================= DASHBOARD ================= */}

        {activeSection === "dashboard" && (

          <section className="admin-content">

            <h1>Dashboard</h1>

            <p>
              Overview of employee leave applications.
            </p>

            <div className="dashboard-cards">

              <div className="dashboard-card">
                <h3>Total Applications</h3>
                <h2>{adminApplications.length}</h2>
                <p>All Leave Requests</p>
              </div>

              <div className="dashboard-card">
                <h3>Pending</h3>
                <h2>{adminPendingCount}</h2>
                <p>Waiting for Approval</p>
              </div>

              <div className="dashboard-card">
                <h3>Approved</h3>
                <h2>{adminApprovedCount}</h2>
                <p>Approved Leaves</p>
              </div>

            </div>

            <div className="applications-container">

              <h2>Recent Leave Applications</h2>

              {adminLoading && adminApplications.length === 0 ? (
                <p>Loading applications...</p>
              ) : (
                renderApplications(
                  [...adminApplications].slice(0, 5),
                  false
                )
              )}

            </div>

          </section>

        )}


        {/* ================= LEAVE APPLICATION ================= */}

        {activeSection === "applications" && (

          <section className="admin-content">

            <h1>Leave Applications</h1>

            <p>
              Review and approve or reject employee leave requests.
            </p>

            <div className="applications-container">

              <h2>
                Pending Applications ({pendingApplications.length})
              </h2>

              {adminLoading && adminApplications.length === 0 ? (
                <p>Loading applications...</p>
              ) : (
                renderApplications(
                  pendingApplications,
                  true
                )
              )}

            </div>

          </section>

        )}


        {/* ================= HISTORY ================= */}

        {activeSection === "history" && (

          <section className="admin-content">

            <h1>Application History</h1>

            <p>
              View all approved and rejected leave applications.
            </p>

            <div className="applications-container">

              <h2>
                Completed Applications ({historyApplications.length})
              </h2>

              {adminLoading && adminApplications.length === 0 ? (

                <p>Loading applications...</p>

              ) : historyApplications.length === 0 ? (

                <p>No application history found.</p>

              ) : (

                <>

                  {/* HISTORY TABLE */}
                  {renderApplications(
                    currentHistoryApplications,
                    false
                  )}


                  {/* PAGINATION */}
                  <div className="pagination">

                    <button
                      onClick={() =>
                        setHistoryPage((prev) => prev - 1)
                      }
                      disabled={historyPage === 1}
                    >
                      Previous
                    </button>

                    <span>
                      Page {historyPage} of {totalHistoryPages}
                    </span>

                    <button
                      onClick={() =>
                        setHistoryPage((prev) => prev + 1)
                      }
                      disabled={
                        historyPage === totalHistoryPages
                      }
                    >
                      Next
                    </button>

                  </div>


                  {/* PAGINATION INFO */}
                  <p className="pagination-info">

                    Showing {indexOfFirstHistory + 1} to{" "}

                    {Math.min(
                      indexOfLastHistory,
                      historyApplications.length
                    )}{" "}

                    of {historyApplications.length} applications

                  </p>

                </>

              )}

            </div>

          </section>

        )}

      </main>

    </div>

  );
}

export default AdminDashboard;
