import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Formation Kubernetes | Santu IT",
  description: "Maîtrisez Kubernetes en pratique : kubeadm, Helm, Argo CD, GitOps, sécurité et observabilité. Formation intensive de 5 semaines par Santu IT.",
  metadataBase: new URL("https://santu.io"),
  openGraph: {
    title: "Formation Kubernetes | Santu IT",
    description: "Construisez un vrai cluster Kubernetes et déployez une application complète avec Helm, Argo CD, sécurité et observabilité.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
