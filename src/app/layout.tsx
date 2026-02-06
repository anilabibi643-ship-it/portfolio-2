import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Portfolio",
  description: "Personal Portfolio using Next.js 15 and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="bg-white shadow-md">
          <div className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">My Portfolio</h1>
            <ul className="flex gap-6">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </nav>

        {/* Page Content */}
        <main className="container mx-auto p-6 flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white mt-10">
          <div className="container mx-auto p-6 text-center space-y-3">
            <p>&copy; {new Date().getFullYear()} Anila | All Rights Reserved</p>
            <div className="flex justify-center gap-6">
              <a
                href="https://github.com/anilabibi643-ship-it"
                target="_blank"
                className="hover:text-blue-400"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/anila-bibi-282a56388?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                className="hover:text-blue-400"
              >
                LinkedIn
              </a>
              <a
                href="anilabibi643@gmail.com"
                className="hover:text-blue-400"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
