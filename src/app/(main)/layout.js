import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";

export default function MainLayout({ children }) {
  return (
    <>
      {/* Fixed copy of the column's shape: fills the gap revealed by
          trackpad overscroll ("rubber-band") so the page looks continuous */}
      <div className="overscroll-backdrop" aria-hidden="true">
        <div className="overscroll-backdrop-column">
          <div className="overscroll-backdrop-main" />
        </div>
      </div>
      <div className="layout">
        <Header />
        <div className="content-wrapper">
          <Sidebar />
          <div className="main">{children}</div>
        </div>
      </div>
    </>
  );
}
