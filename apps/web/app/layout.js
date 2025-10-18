import Providers from "./providers";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Online Testing Platform</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial, sans-serif' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '1rem' }}>
          <Navbar />
          <Providers>
            <main style={{ marginTop: '1rem', minHeight: '70vh' }}>{children}</main>
          </Providers>
          <Footer />
        </div>
      </body>
    </html>
  );
}
