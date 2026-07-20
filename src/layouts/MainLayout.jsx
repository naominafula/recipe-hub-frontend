import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto p-6">
        {children}
      </main>

      <Footer />
    </>
  );
}