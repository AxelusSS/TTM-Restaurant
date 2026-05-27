import { Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/CartContext";

const outfit = Outfit({
  subsets: ["latin"],
});

export const metadata = {
  title: "TTM - Toute Ta Mif",
  description: "Restaurant TTM - Toute Ta Mif. Burgers, Tacos, Kebabs et plus !",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={outfit.className}>
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
