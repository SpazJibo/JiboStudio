import React from "react";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="mt-16 mb-16 md:mt-20 md:mb-20">
      <Outlet />
    </div>
  );
}
