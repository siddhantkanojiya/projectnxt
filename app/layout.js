import Header from "./header/Header";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <Header />   {/* HEADER YAHA LAGTA HAI */}

        <main style={{ padding: "20px" }}>
          {children}
        </main>
        
      </body>
    </html>
  );
}

