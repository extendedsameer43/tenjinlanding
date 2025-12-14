import type { Metadata } from "next";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { SidebarConfigProvider } from "@/contexts/sidebar-context";
import { inter } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "テンジンテックカンパニー合同会社",
  description: "日本から世界へ。伝統と革新を融合させ、確かな技術力で未来を創造します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storageKey = 'nextjs-ui-theme';
                  const theme = localStorage.getItem(storageKey) || 'system';
                  const root = document.documentElement;
                  
                  // Apply theme class immediately
                  root.classList.remove('light', 'dark');
                  
                  if (theme === 'system') {
                    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    root.classList.add(systemTheme);
                  } else {
                    root.classList.add(theme);
                  }
                  
                  // Apply any saved custom theme CSS variables
                  const savedCustomTheme = localStorage.getItem('customThemeStyles');
                  if (savedCustomTheme) {
                    try {
                      const styles = JSON.parse(savedCustomTheme);
                      Object.entries(styles).forEach(([key, value]) => {
                        root.style.setProperty('--' + key, value);
                      });
                    } catch (e) {}
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="system" storageKey="nextjs-ui-theme">
          <SidebarConfigProvider>
            {children}
          </SidebarConfigProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
