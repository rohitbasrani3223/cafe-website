import "./globals.css";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "Shakti Fast Food — Fresh Taste Near Railway Station | Sagar",
  description: "Order fresh momos, burgers, coffee & more from Shakti Fast Food, located near Sagar Railway Station. Quick bites, hot coffee, fast service.",
  keywords: "best fast food near Sagar railway station, momos in Sagar, fast food cafe Sagar, coffee near railway station, shakti fast food",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
