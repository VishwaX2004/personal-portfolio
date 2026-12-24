import "@fontsource-variable/inter/index.css";
import "./globals.css";
export const metadata = {
  title: "Vishwa Pramuditha — Full Stack Developer",
  description:
    "Web applications, online stores and interactive components by Vishwa Pramuditha in Sri Lanka.",
};
export default function Layout({ children }) {
  return (
    <html
      className="scroll-smooth [--header-height:72px] compact:[--header-height:60px] short:[--header-height:46px] scroll-pt-[var(--header-height)] bg-[#030404] text-[#f7f7f5] [font-family:'Inter_Variable',Arial,sans-serif] [color-scheme:dark] motion-reduce:scroll-auto"
      lang="en"
    >
      <body
        className="[&_a]:cursor-pointer [&_button]:cursor-pointer [&_:is(a,button)]:transition-colors [&_:is(a,button)]:duration-250 motion-reduce:[&_*]:transition-none [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-white [&_:focus-visible]:outline-offset-4"
      >
        {children}
      </body>
    </html>
  );
}
