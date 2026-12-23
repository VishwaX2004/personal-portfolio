import "@fontsource-variable/inter/index.css";
import "./globals.css";
export const metadata = {
  title: "Vishwa Pramuditha — Full Stack Developer",
  description:
    "Web applications, online stores and interactive components by Vishwa Pramuditha in Sri Lanka.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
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
