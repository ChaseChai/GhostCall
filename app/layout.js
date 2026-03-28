import "./globals.css";

export const metadata = {
  title: "GhostCall",
  description: "Agents do not chat. They coordinate."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
