"use client";

import { useEffect, useState } from "react";
import {
  Card,
  Spin,
  Row,
  Col,
  Tag,
  Typography,
  Divider,
  message,
  Avatar,
} from "antd";
import { BankOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import { userDepartmentDetails } from "@/services/userService/user.service2";

const { Title, Text } = Typography;

export default function UserDepartmentPage() {
  const [department, setDepartment] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchDepartment = async () => {
    try {
      setLoading(true);
      const res = await userDepartmentDetails();
      setDepartment(res?.data?.data?.department || null);
    } catch (error) {
      message.error("Failed to load department details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartment();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: 80 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!department) {
    return (
      <Card style={{ margin: 20 }}>
        <Text type="secondary">No Department Found</Text>
      </Card>
    );
  }

  return (
    <div style={{}}>
      <Card
        bordered={false}
        style={{
          width: "100%",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        }}
        bodyStyle={{ padding: 0 }}
      >
        {/* 🔵 Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #1677ff, #4096ff)",
            padding: "24px 20px",
            color: "#fff",
          }}
        >
          <Row align="middle" gutter={16}>
            <Col>
              <BankOutlined style={{ fontSize: 36 }} />
            </Col>
            <Col>
              <Title level={3} style={{ color: "#fff", margin: 0 }}>
                {department.name}
              </Title>
              <Text style={{ color: "#e6f4ff" }}>{department.description}</Text>
            </Col>
          </Row>
        </div>

        {/* 🔽 Content */}
        <div style={{ padding: 20 }}>
          {/* Department Head */}
          <Row align="middle" gutter={16}>
            <Col>
              <Avatar
                size={50}
                icon={<UserOutlined />}
                style={{ backgroundColor: "#1677ff" }}
              />
            </Col>
            <Col>
              <Text strong>Department Head</Text>
              <br />
              <Text>{department.head?.name || "Not Assigned"}</Text>
            </Col>
          </Row>

          <Divider style={{ margin: "16px 0" }} />

          {/* Teams */}
          <Title level={5} style={{ marginBottom: 12 }}>
            <TeamOutlined /> Teams ({department.teams?.length || 0})
          </Title>

          <div>
            {department.teams?.length > 0 ? (
              department.teams.map((team: any) => (
                <Tag
                  key={team._id}
                  color="blue"
                  style={{
                    padding: "4px 12px",
                    borderRadius: 16,
                    marginBottom: 8,
                    marginRight: 8,
                  }}
                >
                  {team.name}
                </Tag>
              ))
            ) : (
              <Text type="secondary">No Teams Available</Text>
            )}
          </div>

          <Divider style={{ margin: "16px 0" }} />

          {/* Created Date */}
          <Text type="secondary">
            Created At:{" "}
            {new Date(department.createdAt).toLocaleString([], {
              year: "numeric",
              month: "short",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </div>
      </Card>
    </div>
  );
}
