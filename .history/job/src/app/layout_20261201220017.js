import Header from "@/components/header";
import "./globals.css";
// import Footer from "@/components/footer";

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
