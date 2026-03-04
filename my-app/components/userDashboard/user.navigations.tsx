"use client";

import { useState } from "react";
import { Layout, Menu, Button, Grid, Badge, Input, Space } from "antd";
import {
  DashboardOutlined,
  CheckCircleOutlined,
  TeamOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
  ApartmentOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";

import { useRouter, usePathname } from "next/navigation";

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

export default function UserNavigation({
  children,
}: {
  children: React.ReactNode;
}) {
  const screens = useBreakpoint();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const selectedKey = pathname.split("/")[2] || "dashboard";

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
              height: 64,
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: collapsed ? "center" : "flex-start",
              paddingLeft: collapsed ? 0 : 20,
              fontWeight: 600,
            }}
          >
            USER PANEL
          </div>

          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={(e) => router.push(`/user/${e.key}`)}
            items={[
              {
                key: "dashboard",
                icon: <DashboardOutlined />,
                label: "Dashboard",
              },
              {
                key: "tasks",
                icon: <CheckCircleOutlined />,
                label: "Tasks",
              },
              {
                key: "department",
                icon: <ApartmentOutlined />,
                label: "Department",
              },
              {
                key: "teams",
                icon: <TeamOutlined />,
                label: "Teams",
              },
              {
                key: "profile",
                icon: <UserOutlined />,
                label: "Profile",
              },
            ]}
          />
        </div>

        {/* Logout Section */}
        <div style={{ padding: 5, paddingTop: 350 }}>
          <Button
            type="primary"
            danger
            block={!collapsed}
            icon={<LogoutOutlined />}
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

      {/* MAIN SECTION */}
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
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 24px",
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

          {/* <Space size="large">
            <Input.Search placeholder="Search..." />
            <Badge count={3}>
              <BellOutlined style={{ fontSize: 20 }} />
            </Badge>
          </Space> */}
        </Header>

        {/* CONTENT */}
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
