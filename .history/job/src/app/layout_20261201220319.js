import Header from "@/components/Header/header";
import Footer from "@/components/Footer/Footer";
import "./globals.css";


export const metadata = {
  title: "HR Platform",
  description: "İş və karyera platforması",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body>
        <Header />

         {children}

         <Footer />
        </body>
    </html>
  );
}
