import './globals.css';

export const metadata = {
  title: 'Inventory Manager — Kitchen Inventory Manager',
  description:
    'Kitchen inventory management system for Kraftd restaurant. Track stock, manage recipes, and automate ingredient deductions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script src="https://cdn.lordicon.com/lordicon.js" async></script>
        {children}
      </body>
    </html>
  );
}
