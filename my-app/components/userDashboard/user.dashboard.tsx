"use client";

import { Row, Col, Card, Typography, Calendar, Button } from "antd";
import { Column, Line, Pie } from "@ant-design/plots";
import { useEffect, useState } from "react";
import { userDeatils } from "../../services/userService/user.service2";
import { logoutUser } from "../../services/authService/auth.service";

const { Title, Text } = Typography;

const DashboardContent = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await userDeatils();
        console.log("res", response);
        setDashboardData(response.data.data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      }
    };

    fetchDashboard();
  }, []);

  // Logout Handler Added
  const handleLogout = async () => {
    try {
      await logoutUser();
      localStorage.clear(); 
      window.location.href = "/login"; 
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // ---------------- STATS DATA ----------------
  const totalTasks = dashboardData?.totalTasks || 0;
  const pendingTasks = dashboardData?.pendingTasks || 0;
  const criticalTasks = dashboardData?.criticalTasks || 0;
  const completedTasks = dashboardData?.completedTasks || 0;

  // ---------------- COLUMN CHART ----------------
  const columnData = [
    { month: "Jan", tasks: 30 },
    { month: "Feb", tasks: 45 },
    { month: "Mar", tasks: 38 },
    { month: "Apr", tasks: 50 },
    { month: "May", tasks: 42 },
    { month: "Jun", tasks: 60 },
  ];

  const columnConfig = {
    data: columnData,
    xField: "month",
    yField: "tasks",
    colorField: "month",
    label: { position: "top" },
    height: 300,
    autoFit: true,
  };

  // ---------------- LINE CHART ----------------
  const lineData = [
    { month: "Jan", value: 20 },
    { month: "Feb", value: 35 },
    { month: "Mar", value: 28 },
    { month: "Apr", value: 40 },
    { month: "May", value: 32 },
    { month: "Jun", value: 50 },
  ];

  const lineConfig = {
    data: lineData,
    xField: "month",
    yField: "value",
    point: { size: 5 },
    smooth: true,
    height: 300,
    autoFit: true,
  };

  // ---------------- PIE CHART ----------------
  const pieData = [
    { type: "Completed", value: completedTasks },
    { type: "Pending", value: pendingTasks },
    { type: "Critical", value: criticalTasks },
  ];

  const pieConfig = {
    data: pieData,
    angleField: "value",
    colorField: "type",
    radius: 0.8,
    label: { type: "outer" },
    height: 300,
    autoFit: true,
  };

  return (
    <>
      {/* ---------------- STAT CARDS ---------------- */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Text>Total Tasks</Text>
            <Title level={3}>{totalTasks}</Title>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Text>Pending Tasks</Text>
            <Title level={3}>{pendingTasks}</Title>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Text>Critical Tasks</Text>
            <Title level={3}>{criticalTasks}</Title>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Text>Completed Tasks</Text>
            <Title level={3}>{completedTasks}</Title>
          </Card>
        </Col>
      </Row>

      {/* ---------------- CHARTS ---------------- */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="Task Analytics (Monthly)">
            <Column {...columnConfig} />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Monthly Progress Trend">
            <Line {...lineConfig} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="Task Distribution">
            <Pie {...pieConfig} />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Calendar">
            <Calendar fullscreen={false} />
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default DashboardContent;
