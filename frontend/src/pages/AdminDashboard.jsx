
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
  return (
    <section className="dashboard">

      <h1>Admin Dashboard</h1>

      <p>Welcome, {user.name}!</p>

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

        <h2>Employee Leave Applications</h2>

        {adminMessage && (
          <p className="form-message">
            {adminMessage}
          </p>
        )}

        {adminLoading && adminApplications.length === 0 ? (
          <p>Loading applications...</p>
        ) : adminApplications.length === 0 ? (
          <p>No leave applications found.</p>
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
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {adminApplications.map((application) => (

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

                    <td>

                      {application.status === "Pending" ? (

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

                      ) : (
                        <span>Completed</span>
                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        <button
          className="login-btn"
          onClick={() => loadAdminLeaves(token)}
          disabled={adminLoading}
        >
          {adminLoading
            ? "Refreshing..."
            : "Refresh Applications"}
        </button>

      </div>

    </section>
  );
}

export default AdminDashboard;
