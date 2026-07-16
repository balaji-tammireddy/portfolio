import "./globals.css";

export const metadata = {
  title: "Balaji Ganesh Tammireddy — AI & ML Engineer",
  description:
    "Portfolio of Balaji Ganesh Tammireddy — AI/ML engineering, reinforcement learning, speaker recognition research, and full-stack projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
