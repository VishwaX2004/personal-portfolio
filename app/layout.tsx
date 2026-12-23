import "@fontsource-variable/inter/index.css";
import "./globals.css";
export const metadata = {
  title: "Vishwa Pramuditha — Full Stack Developer",
  description:
    "Web applications, online stores and interactive components by Vishwa Pramuditha in Sri Lanka.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
