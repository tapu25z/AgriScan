import { APP_NAME, APP_DESCRIPTION } from "@agri-scan/shared";
import { Providers } from "./providers";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
export const metadata = {
    title: APP_NAME,
    description: APP_DESCRIPTION,
    icons: {
        icon: "/icon.png",
        shortcut: "/favicon.ico",
    },
};
export default function RootLayout({ children, }) {
    return (<html lang="vi">
      <body className="antialiased">
        <Providers>
          <CartProvider>{children}</CartProvider>
        </Providers>
      </body>
    </html>);
}
