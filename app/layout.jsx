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
      className="scroll-smooth scroll-pt-[72px] bg-[#030404] text-[#f7f7f5] [font-family:'Inter_Variable',Arial,sans-serif] [color-scheme:dark] motion-reduce:scroll-auto"
      lang="en"
      suppressHydrationWarning
    >
      <body
        className="[&_a]:cursor-pointer [&_button]:cursor-pointer [&_:is(a,button)]:transition-colors [&_:is(a,button)]:duration-250 motion-reduce:[&_*]:transition-none [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-white [&_:focus-visible]:outline-offset-4"
        suppressHydrationWarning
      >
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Suppress hydration warnings caused by browser extensions
              if (typeof window !== 'undefined') {
                const originalError = console.error;
                console.error = (...args) => {
                  if (args[0] && args[0].includes('hydration')) {
                    // Filter out hydration warnings
                    return;
                  }
                  originalError.apply(console, args);
                };
                
                // Also clean up extension attributes
                setTimeout(() => {
                  document.querySelectorAll('[bis_skin_checked],[bis_register]').forEach(el => {
                    el.removeAttribute('bis_skin_checked');
                    el.removeAttribute('bis_register');
                  });
                }, 100);
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
