
import Sidebar from "@/components/bar/Sidebar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="sm:w-1/12 sm:overflow-x-hidden">
        <Sidebar />
      </div>
      <main className="flex-1 pb-[100px] sm:pb-[0px]">{children}</main>
    </div>
  );
}
