import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MascotChat from '@/components/MascotChat';

export const metadata: Metadata = {
  title: 'Pattaswamy Gourav Pragvamsa | Software Engineer & PwC Associate',
  description: 'Interactive portfolio of Pattaswamy Gourav Pragvamsa - Associate at PwC specializing in Salesforce DevOps, CI/CD release engineering, and AI/ML research.',
  keywords: ['Gourav Pragvamsa', 'PwC', 'Salesforce DevOps', 'AI ML', 'Portfolio', 'Software Engineer'],
  authors: [{ name: 'Pattaswamy Gourav Pragvamsa' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-sage-200 text-forest-900 antialiased selection:bg-sienna-600 selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MascotChat />
      </body>
    </html>
  );
}
