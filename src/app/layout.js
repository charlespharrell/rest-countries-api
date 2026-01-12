import "./globals.css";
import Navbar from "../component/Navbar";
import { ThemeProvider } from "@/context/ThemeContext";
export const metadata = {
  title: "rest-coutries-api",
  description: "Search for any country in the world",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >
        <ThemeProvider>
          <Navbar/>
          <div className="pt-10 sm:pt-18">
            {children}  
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
