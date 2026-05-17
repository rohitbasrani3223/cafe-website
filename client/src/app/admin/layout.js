import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Admin Panel — Shakti Fast Food",
  description: "Shakti Fast Food Admin Dashboard",
};

export default function AdminLayout({ children }) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a1a",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
          },
        }}
      />
      {children}
    </>
  );
}
