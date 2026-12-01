import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'EducaDigital | Tecnologia para todos', description: 'Protótipo acadêmico de inclusão digital e aprendizagem.' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {return <html lang="pt-BR"><body>{children}</body></html>}
