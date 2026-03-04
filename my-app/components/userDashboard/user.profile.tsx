"use client";

import { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  Avatar,
  Tag,
  Spin,
  message,
  Divider,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  TeamOutlined,
  BankOutlined,
} from "@ant-design/icons";
import { userDetails } from "@/services/userService/user.service2";

const { Title, Text } = Typography;

export default function UserProfile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await userDetails();
      setUser(res?.data?.data || null);
    } catch (error) {
      message.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: 80 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!user) {
    return (
      <Card style={{ margin: 20 }}>
        <Text type="secondary">Profile not found</Text>
      </Card>
    );
  }

  return (
    <div style={{}}>
      <Card
        bordered={false}
        style={
          {
            //borderRadius: 12,
            //boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }
        }
      >
        {/* 🔵 Top Section */}
        <Row align="middle" gutter={16}>
          <Col>
            <Avatar size={80} icon={<UserOutlined />} />
          </Col>
          <Col>
            <Title level={3} style={{ margin: 0 }}>
              {user.name}
            </Title>
            <Text type="secondary">
              <MailOutlined /> {user.email}
            </Text>
            <div style={{ marginTop: 8 }}>
              <Tag color={!user.isActive ? "green" : "red"}>
                {!user.isActive ? "Active" : "Inactive"}
              </Tag>

              <Tag color="blue" style={{ marginLeft: 8 }}>
                Role: {user.role}
              </Tag>
            </div>
          </Col>
        </Row>

        <Divider />

        {/* 🏢 Department & Teams */}
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card size="small">
              <Title level={5}>
                <BankOutlined /> Department
              </Title>
              <Text>{user.department?.name || "Not Assigned"}</Text>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card size="small">
              <Title level={5}>
                <TeamOutlined /> Teams
              </Title>
              {user.teams?.length > 0 ? (
                user.teams.map((team: any) => (
                  <Tag key={team._id} color="blue">
                    {team.name}
                  </Tag>
                ))
              ) : (
                <Text type="secondary">No Teams</Text>
              )}
            </Card>
          </Col>
        </Row>

        <Divider />

        {/* 📅 Created Date */}
        <Text type="secondary">
          Joined On:{" "}
          {new Date(user.createdAt).toLocaleString([], {
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </Card>
    </div>
  );
}
