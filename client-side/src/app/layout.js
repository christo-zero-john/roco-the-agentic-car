import "./globals.css";

export const metadata = {
  title: "Roco - Client Side",
  description: "Web interface for Roco the Agentic Car",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
