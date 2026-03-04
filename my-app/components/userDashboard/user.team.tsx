"use client";

import { useEffect, useState } from "react";
import { Card, Row, Col, Typography, Spin, message, Avatar, Tag } from "antd";
import { TeamOutlined, UserOutlined } from "@ant-design/icons";
import { userTeamDetails } from "@/services/userService/user.service2";

const { Title, Text } = Typography;

export default function UserTeamPage() {
  const [teams, setTeams] = useState<any[]>([]);
  const [totalTeams, setTotalTeams] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const res = await userTeamDetails();
      setTeams(res?.data?.data?.teams || []);
      setTotalTeams(res?.data?.data?.totalTeams || 0);
    } catch (error) {
      message.error("Failed to load teams");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const cardColors = [
    "#eef6ff", // soft blue
    "#f6f0ff", // soft purple
    "#eafaf1", // soft green
    "#fff4e6", // soft orange
    "#ffeef3", // soft pink
  ];

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: 80 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div>
      <Title level={3} style={{ marginBottom: 20 }}>
        <TeamOutlined /> My Teams ({totalTeams})
      </Title>

      {teams.length === 0 ? (
        <Card
          style={{
            background: "#eef6ff",
            borderRadius: 12,
          }}
        >
          <Text type="secondary">You are not assigned to any team.</Text>
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {teams.map((team, index) => (
            <Col xs={24} sm={12} key={team._id}>
              <Card
                hoverable
                bordered={false}
                style={{
                  borderRadius: 12,
                  height: 260,
                  background: cardColors[index % cardColors.length],
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <Title level={4} style={{ marginBottom: 4 }}>
                    {team.name}
                  </Title>

                  <Text type="secondary">{team.description}</Text>

                  <div style={{ marginTop: 12 }}>
                    <Tag color="blue">{team.department?.name}</Tag>
                  </div>
                </div>

                <div>
                  <div style={{ marginBottom: 8 }}>
                    <Text strong>Team Lead</Text>
                    <br />
                    <Avatar
                      size={32}
                      icon={<UserOutlined />}
                      style={{ marginRight: 8 }}
                    />
                    <Text>{team.teamLead?.name || "Not Assigned"}</Text>
                  </div>

                  <Text type="secondary">
                    Members: {team.teamMembers?.length || 0}
                  </Text>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
