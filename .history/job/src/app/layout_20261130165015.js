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
        <main>{children}</main>
        <Footer />
        {children}
        </body>
    </html>
  );
}
