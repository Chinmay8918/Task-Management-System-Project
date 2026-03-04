"use client";

import { useState, useEffect } from "react";
import {
  Card,
  Table,
  Button,
  Input,
  Drawer,
  Select,
  message,
  Popconfirm,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

import {
  createTeam,
  getAllTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
} from "@/services/teamService/team.service";

import { getAllDepartments } from "@/services/departmentService/department.service";
import { getAllUsers } from "@/services/userService/user.service";

const { Option } = Select;

interface Reference {
  _id: string;
  name: string;
}

interface Team {
  _id: string;
  name: string;
  description?: string;
  department?: Reference;
  teamLead?: Reference;
  teamMembers?: Reference[];
  createdAt?: string;
}

export default function TeamPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [departments, setDepartments] = useState<Reference[]>([]);
  const [users, setUsers] = useState<Reference[]>([]);
  const [loading, setLoading] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTitle, setDrawerTitle] = useState("");
  const [editTeamId, setEditTeamId] = useState<string | null>(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const [selectedDepartment, setSelectedDepartment] = useState<string>("ALL");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    department: null as Reference | null,
    teamLead: null as Reference | null,
    teamMembers: [] as Reference[],
  });

  const [errors, setErrors] = useState<any>({});

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const res = await getAllTeams();
      setTeams(res.data?.data || res.data || []);
    } catch {
      message.error("Failed to load teams");
    } finally {
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await getAllDepartments();
      setDepartments(res.data?.data || res.data || []);
    } catch {
      message.error("Failed to load departments");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data?.data || res.data || []);
    } catch {
      message.error("Failed to load users");
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [refreshFlag]);

  useEffect(() => {
    fetchDepartments();
    fetchUsers();
  }, []);

  const filteredTeams =
    selectedDepartment === "ALL"
      ? teams
      : teams.filter((team) => team.department?._id === selectedDepartment);

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.name.trim()) {
      newErrors.name = "Team name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.department) {
      newErrors.department = "Department is required";
    }

    if (!formData.teamLead) {
      newErrors.teamLead = "Team Lead is required";
    }

    if (!formData.teamMembers.length) {
      newErrors.teamMembers = "At least one team member is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveTeam = async () => {
    if (!validateForm()) return;

    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        department: formData.department,
        teamLead: formData.teamLead,
        teamMembers: formData.teamMembers,
      };

      if (editTeamId) {
        await updateTeam(editTeamId, payload);
        message.success("Team Updated");
      } else {
        await createTeam(payload);
        message.success("Team Created");
      }

      setDrawerOpen(false);
      setEditTeamId(null);
      setFormData({
        name: "",
        description: "",
        department: null,
        teamLead: null,
        teamMembers: [],
      });
      setErrors({});
      setRefreshFlag(!refreshFlag);
    } catch {
      message.error("Operation failed");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTeam(id);
      message.success("Team Deleted");
      setRefreshFlag(!refreshFlag);
    } catch {
      message.error("Delete failed");
    }
  };

  const columns = [
    { title: "Team Name", dataIndex: "name" },
    { title: "Description", dataIndex: "description" },
    {
      title: "Department",
      render: (_: unknown, record: Team) => record.department?.name || "-",
    },
    {
      title: "Team Lead",
      render: (_: unknown, record: Team) => record.teamLead?.name || "-",
    },
    {
      title: "Members",
      render: (_: unknown, record: Team) =>
        record.teamMembers?.length
          ? record.teamMembers.map((m) => m.name).join(", ")
          : "-",
    },
    {
      title: "Update",
      render: (_: unknown, record: Team) => (
        <Button
          type="link"
          onClick={async () => {
            const res = await getTeamById(record._id);
            const data = res.data?.data || res.data;

            const selectedDepartment = departments.find(
              (d) =>
                d._id === data.department?._id || d._id === data.department,
            );

            const selectedLead = users.find(
              (u) => u._id === data.teamLead?._id || u._id === data.teamLead,
            );

            const selectedMembers = users.filter((u) =>
              (data.teamMembers || []).some(
                (m: any) => m?._id === u._id || m === u._id,
              ),
            );

            setFormData({
              name: data.name,
              description: data.description,
              department: selectedDepartment || null,
              teamLead: selectedLead || null,
              teamMembers: selectedMembers,
            });

            setEditTeamId(record._id);
            setDrawerTitle("Update Team");
            setDrawerOpen(true);
          }}
        >
          Update
        </Button>
      ),
    },
    {
      title: "Delete",
      render: (_: unknown, record: Team) => (
        <Popconfirm
          title="Are you sure to delete?"
          onConfirm={() => handleDelete(record._id)}
        >
          <Button type="link" danger>
            Delete
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <>
      <Card
        title="Teams"
        extra={
          <>
            <Select
              value={selectedDepartment}
              onChange={(value) => setSelectedDepartment(value)}
              style={{ width: 200, marginRight: 10 }}
              options={[
                { label: "All Departments", value: "ALL" },
                ...departments.map((d) => ({
                  label: d.name,
                  value: d._id,
                })),
              ]}
            />

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setDrawerTitle("Create Team");
                setEditTeamId(null);
                setFormData({
                  name: "",
                  description: "",
                  department: null,
                  teamLead: null,
                  teamMembers: [],
                });
                setErrors({});
                setDrawerOpen(true);
              }}
            >
              Create Team
            </Button>
          </>
        }
      >
        <Table
          loading={loading}
          columns={columns}
          dataSource={filteredTeams}
          rowKey="_id"
          pagination={{ pageSize: 20, showSizeChanger: false }}
          scroll={{ y: 330 }}
        />
      </Card>

      <Drawer
        title={drawerTitle}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {/* Team Name */}
        <div>
          <label>Team Name *</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        {/* Description */}
        <div style={{ marginTop: 15 }}>
          <label>Description *</label>
          <Input
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
          {errors.description && (
            <div style={{ color: "red" }}>{errors.description}</div>
          )}
        </div>

        {/* Department */}
        <div style={{ marginTop: 15 }}>
          <label>Department *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.department?._id}
            onChange={(value) => {
              const selected = departments.find((d) => d._id === value);
              if (selected) setFormData({ ...formData, department: selected });
            }}
          >
            {departments.map((d) => (
              <Option key={d._id} value={d._id}>
                {d.name}
              </Option>
            ))}
          </Select>
          {errors.department && (
            <div style={{ color: "red" }}>{errors.department}</div>
          )}
        </div>

        {/* Team Lead */}
        <div style={{ marginTop: 15 }}>
          <label>Team Lead *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.teamLead?._id}
            onChange={(value) => {
              const selected = users.find((u) => u._id === value);
              if (selected) setFormData({ ...formData, teamLead: selected });
            }}
          >
            {users.map((u) => (
              <Option key={u._id} value={u._id}>
                {u.name}
              </Option>
            ))}
          </Select>
          {errors.teamLead && (
            <div style={{ color: "red" }}>{errors.teamLead}</div>
          )}
        </div>

        {/* Team Members */}
        <div style={{ marginTop: 15 }}>
          <label>Team Members *</label>
          <Select
            mode="multiple"
            style={{ width: "100%" }}
            value={formData.teamMembers.map((m) => m._id)}
            onChange={(values) => {
              const selectedMembers = users.filter((u) =>
                values.includes(u._id),
              );
              setFormData({ ...formData, teamMembers: selectedMembers });
            }}
          >
            {users.map((u) => (
              <Option key={u._id} value={u._id}>
                {u.name}
              </Option>
            ))}
          </Select>
          {errors.teamMembers && (
            <div style={{ color: "red" }}>{errors.teamMembers}</div>
          )}
        </div>

        <Button
          type="primary"
          block
          style={{ marginTop: 25 }}
          onClick={handleSaveTeam}
        >
          Save
        </Button>
      </Drawer>
    </>
  );
}
