// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body suppressHydrationWarning={true}>{children}</body>
//     </html>
//   );
// }
import AdminNavigation from "@/components/adminDashboard/admin.navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminNavigation>{children}</AdminNavigation>;
}