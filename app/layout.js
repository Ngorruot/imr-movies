
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This file defines the main layout of the IMR website.
 * It receives page content through the children property.
 * It imports the navbar, footer and global stylesheet.
 * It places the page content between the navbar and footer.
 * The output is a consistent layout across the website.
 *
 * Updated by kwan, December 4, 2026:
 * wrapped the site in AuthProvider so every page knows who is signed in.
 */

import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AuthProvider from "../components/AuthProvider";

// Website metadata
export const metadata = {
  title: "IMR Movies",
  description: "Internet Movies Rental Company",
};

// Main website layout
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
