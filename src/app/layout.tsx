import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/header/Header";
import "./globals.css";
import { CarrinhoProvider } from "@/contexts/CarrinhoContext";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "E-commerce",
  description: "E-commerce para compra de produtos digitais",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        <CarrinhoProvider>
          <ToastContainer autoClose={1000} theme="colored" />
          <Header />
          <main>
            {children}
          </main>        
        </CarrinhoProvider>
      </body>
      <Script src="https://kit.fontawesome.com/ba7c57d421.js"></Script>
    </html>
  );
}
