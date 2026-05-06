import Sidebar from "./Sidebar";

function DashboardLayout({ children, role = "teacher" }) {
  return (
    <div className="dashboard-shell">
      <Sidebar role={role} />
      <main className="dashboard-main">{children}</main>
    </div>
  );
}

export default DashboardLayout;
