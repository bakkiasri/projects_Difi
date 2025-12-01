// app/layout.tsx
import Navbar from "@/components/navbar";
import "./globals.css";

export const metadata = {
  title: "My App",
  description: "Example Layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* 🔹 Navbar */}
        <nav className="p-4 bg-">
          <h3>
            <Navbar />{" "}
          </h3>
        </nav>

        {/* 🔹 Page content */}
        <main style={{ padding: "20px" }}>{children}</main>
      </body>
    </html>
  );
}
