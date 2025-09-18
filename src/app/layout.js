import "./globals.css"; // keep your global CSS imports here
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "My App",          // you can customize this
  description: "Next.js project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
