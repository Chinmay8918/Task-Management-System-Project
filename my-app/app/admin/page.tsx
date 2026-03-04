// import React from "react";
// import AdminDashboard from "@/components/adminDashboard/admin.dashboard";

// const Page = () => {
//   return (
//     <div>
//       <AdminDashboard />
//     </div>
//   );
// };

// export default Page;
import { redirect } from "next/navigation";

export default function Page() {
  redirect("/admin/dashboard");
}