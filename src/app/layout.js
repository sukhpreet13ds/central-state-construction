import { Josefin_Sans } from "next/font/google";
import "animate.css";
import "./globals.css";
import "./responsive.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollRevealInit from "../components/ScrollRevealInit";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata = {
  title: "Center State Construction, Inc. | Custom Homes Built Around You",
  description:
    "For more than 35 years, Center State Construction has been building custom homes throughout Central Florida.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={josefinSans.variable}>
      <body className={josefinSans.className}>
        <ScrollRevealInit />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
