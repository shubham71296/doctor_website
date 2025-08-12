import React, { useState, useCallback } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const AdminLayout: React.FC = React.memo(() => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSidebarClose = useCallback(() => setSidebarOpen(false), []);
  const handleSidebarToggle = useCallback(
    () => setSidebarOpen((open) => !open),
    []
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose} />
      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
        <Header onSidebarToggle={handleSidebarToggle} />
        <main className="flex-1 px-4 sm:p-6 md:px-8 w-full py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
});

export default AdminLayout;
