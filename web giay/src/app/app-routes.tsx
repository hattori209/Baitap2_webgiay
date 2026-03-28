import React from "react";
import { createBrowserRouter, Outlet } from "react-router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 font-sans">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
    ],
  },
]);
