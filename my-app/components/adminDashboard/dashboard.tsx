"use client";

import { useEffect, useState } from "react";
import { Row, Col, Card, Typography, Calendar, Spin, Tag } from "antd";
import { Column, Line, Pie } from "@ant-design/charts";
import { getAllLogs } from "@/services/activityLogService/activity.log.service";

const { Text } = Typography;

/* ---------------- TYPES ---------------- */

type LogStatus = "success" | "warning" | "error";

interface ActivityLog {
  _id: string;
  userName: string;
  action: string;
  module?: string;
  description?: string;
  status: LogStatus;
  createdAt: string;
}

interface GetAllLogsResponse {
  data?: {
    logs?: ActivityLog[];
  };
}

/* ---------------- COMPONENT ---------------- */

export default function DashboardComponent() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  /* ---------------- FETCH ACTIVITY LOGS ---------------- */

  const fetchLogs = async (): Promise<void> => {
    try {
      setLoading(true);
      const res: GetAllLogsResponse = await getAllLogs();
      setLogs(res?.data?.logs ?? []);
    } catch (error) {
      console.error("Failed to fetch logs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  /* ---------------- ANALYTICS ---------------- */

  const analyticsData = [
    { type: "Users", value: 520 },
    { type: "Teams", value: 40 },
    { type: "Departments", value: 20 },
    { type: "Tasks", value: 900 },
  ];

  const performanceData = [
    { time: "Mon", value: 40 },
    { time: "Tue", value: 65 },
    { time: "Wed", value: 55 },
    { time: "Thu", value: 80 },
    { time: "Fri", value: 70 },
    { time: "Sat", value: 95 },
    { time: "Sun", value: 60 },
  ];

  const columnConfig = {
    data: analyticsData,
    xField: "type",
    yField: "value",
    colorField: "type",
    height: 250,
    autoFit: true,
  };

  const lineConfig = {
    data: performanceData,
    xField: "time",
    yField: "value",
    smooth: true,
    height: 220,
    autoFit: true,
  };

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} lg={16}>
        <Card title="System Analysis">
          <Column {...columnConfig} />
        </Card>

        <Card title="Performance Monitoring" style={{ marginTop: 20 }}>
          <Line {...lineConfig} />
        </Card>

        <Card title="Department Task Distribution" style={{ marginTop: 20 }}>
          <Pie
            data={[
              { department: "Engineering", value: 120 },
              { department: "Marketing", value: 80 },
              { department: "HR", value: 40 },
              { department: "Finance", value: 60 },
              { department: "Sales", value: 100 },
            ]}
            angleField="value"
            colorField="department"
            radius={0.9}
            height={320}
          />
        </Card>
      </Col>

      <Col xs={24} lg={8}>
        <Card
          title="Activity Logs"
          bodyStyle={{ height: 520, overflowY: "auto" }}
        >
          {loading ? (
            <Spin />
          ) : logs.length === 0 ? (
            <Text type="secondary">No activity found</Text>
          ) : (
            logs.map((log) => (
              <div
                key={log._id}
                style={{
                  padding: 12,
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <Text strong>{log.userName}</Text>
                <br />

                <Text>
                  {log.action}
                  {log.module && ` | ${log.module}`}
                </Text>
                <br />

                {log.description && (
                  <>
                    <Text type="secondary">{log.description}</Text>
                    <br />
                  </>
                )}

                <Tag
                  color={
                    log.status === "success"
                      ? "green"
                      : log.status === "warning"
                        ? "orange"
                        : "red"
                  }
                >
                  {log.status.toUpperCase()}
                </Tag>

                <br />

                <Text type="secondary" style={{ fontSize: 12 }}>
                  {new Date(log.createdAt).toLocaleString()}
                </Text>
              </div>
            ))
          )}
        </Card>

        <Card title="Calendar" style={{ marginTop: 20 }}>
          <Calendar fullscreen={false} />
        </Card>
      </Col>
    </Row>
  );
}
