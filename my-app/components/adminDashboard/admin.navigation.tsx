"use client";

import { useState } from "react";
import { Layout, Menu, Button, Grid } from "antd";
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  FileSearchOutlined,
  LogoutOutlined,
  ApartmentOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";

import { useRouter, usePathname } from "next/navigation";
import { logoutUser } from "../../services/authService/auth.service"; 

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

export default function AdminNavigation({
  children,
}: {
  children: React.ReactNode;
}) {
  const screens = useBreakpoint();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const selectedKey = pathname.split("/")[2] || "dashboard";

  // Logout Handler 
  const handleLogout = async () => {
    try {
      await logoutUser();
      localStorage.clear(); 
      router.push("/login"); 
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        breakpoint="lg"
        collapsedWidth={screens.lg ? 80 : 0}
        width={200}
        style={{
          position: "fixed",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Section */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              color: "white",
              padding: 20,
              fontWeight: 700,
              textAlign: collapsed ? "center" : "left",
            }}
          >
            ADMIN PANEL
          </div>

          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={(e) => router.push(`/admin/${e.key}`)}
            items={[
              {
                key: "dashboard",
                icon: <DashboardOutlined />,
                label: "Dashboard",
              },
              { key: "users", icon: <UserOutlined />, label: "Users" },
              {
                key: "departments",
                icon: <ApartmentOutlined />,
                label: "Departments",
              },
              { key: "teams", icon: <TeamOutlined />, label: "Teams" },
              { key: "tasks", icon: <FileSearchOutlined />, label: "Tasks" },
              {
                key: "profile",
                icon: <UserOutlined />,
                label: "Profile",
              },
            ]}
          />
        </div>

        {/* Logout Section */}
        <div style={{ padding: 5, paddingTop: 309 }}>
          <Button
            type="primary"
            danger
            block={!collapsed}
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            style={{
              width: "100%",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {!collapsed && "Logout"}
          </Button>
        </div>
      </Sider>

      {/* RIGHT SIDE */}
      <Layout
        style={{
          marginLeft: collapsed ? (screens.lg ? 80 : 0) : 200,
          transition: "all 0.2s",
        }}
      >
        {/* HEADER */}
        <Header
          style={{
            height: 64,
            background: "#fff",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            zIndex: 1000,
          }}
        >
          {collapsed ? (
            <MenuUnfoldOutlined
              onClick={() => setCollapsed(false)}
              style={{ fontSize: 20, cursor: "pointer" }}
            />
          ) : (
            <MenuFoldOutlined
              onClick={() => setCollapsed(true)}
              style={{ fontSize: 20, cursor: "pointer" }}
            />
          )}
        </Header>

        <Content
          style={{
            margin: 13,
            padding: 24,
            background: "#fff",
            minHeight: 280,
            overflow: "auto",
            height: "calc(100vh - 112px)",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
