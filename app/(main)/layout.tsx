import { Bottombar } from "@/components/BottomBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col lg:pl-[224px]">
      <Sidebar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Bottombar />
      <Footer />
    </div>
  );
}
