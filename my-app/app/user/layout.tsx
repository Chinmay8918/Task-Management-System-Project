// import AdminNavigation from "@/components/adminDashboard/admin.navigation";
import UserNavigation from "@/components/userDashboard/user.navigations";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UserNavigation>{children}</UserNavigation>;
}
