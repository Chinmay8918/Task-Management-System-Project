"use client";

import { useState, useEffect } from "react";
import {
  Card,
  Table,
  Button,
  Input,
  Drawer,
  message,
  Popconfirm,
  Select,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "@/services/departmentService/department.service";

import { getAllTeams } from "@/services/teamService/team.service";
import { getAllUsers } from "@/services/userService/user.service";

const { Option } = Select;

interface Reference {
  _id: string;
  name: string;
}

interface Department {
  _id: string;
  name: string;
  description?: string;
  head?: Reference;
  teams?: Reference[];
  createdAt?: string;
}

export default function DepartmentPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<Department[]>([]);
  const [teams, setTeams] = useState<Reference[]>([]);
  const [users, setUsers] = useState<Reference[]>([]);
  const [loading, setLoading] = useState(false);

  const [searchText, setSearchText] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTitle, setDrawerTitle] = useState("");

  const [editDepartmentId, setEditDepartmentId] = useState<string | null>(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    head: null as Reference | null,
    teams: [] as Reference[],
  });

  const [errors, setErrors] = useState<any>({});

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const res = await getAllDepartments();
      const data = res?.data?.data || res?.data || [];
      setDepartments(data);
      setFilteredUsers(data);
    } catch {
      message.error("Failed to load departments");
    } finally {
      setLoading(false);
    }
  };

  const fetchTeams = async () => {
    try {
      const res = await getAllTeams();
      setTeams(res?.data?.data || res?.data || []);
    } catch {
      message.error("Failed to load teams");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      const data = res?.data?.data || res?.data || [];
      const mappedUsers = data.map((u: any) => ({
        _id: u._id,
        name: u.name,
      }));
      setUsers(mappedUsers);
    } catch {
      message.error("Failed to load users");
    }
  };

  useEffect(() => {
    fetchDepartments();
    fetchTeams();
    fetchUsers();
  }, [refreshFlag]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!searchText) {
        setFilteredUsers(departments);
      } else {
        const filtered = departments.filter(
          (dep) =>
            dep.name?.toLowerCase().includes(searchText.toLowerCase()) ||
            dep.head?.name?.toLowerCase().includes(searchText.toLowerCase()),
        );
        setFilteredUsers(filtered);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText, departments]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.name.trim()) {
      newErrors.name = "Department name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.head) {
      newErrors.head = "Department head is required";
    }

    if (!formData.teams.length) {
      newErrors.teams = "At least one team is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveDepartment = async () => {
    if (!validateForm()) return;

    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        head: formData.head,
        teams: formData.teams,
      };

      if (editDepartmentId) {
        await updateDepartment(editDepartmentId, payload);
        message.success("Department Updated");
      } else {
        await createDepartment(payload);
        message.success("Department Created");
      }

      setDrawerOpen(false);
      setEditDepartmentId(null);
      setFormData({
        name: "",
        description: "",
        head: null,
        teams: [],
      });
      setErrors({});
      setRefreshFlag(!refreshFlag);
    } catch {
      message.error("Operation failed");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDepartment(id);
      message.success("Department Deleted");
      setRefreshFlag(!refreshFlag);
    } catch {
      message.error("Delete failed");
    }
  };

  const columns = [
    { title: "Department Name", dataIndex: "name" },
    { title: "Description", dataIndex: "description" },
    {
      title: "Head",
      render: (_: unknown, record: Department) => record.head?.name || "-",
    },
    {
      title: "Teams",
      render: (_: unknown, record: Department) =>
        record.teams && record.teams.length > 0
          ? record.teams.map((t) => t.name).join(", ")
          : "-",
    },
    {
      title: "Created At",
      render: (_: unknown, record: Department) =>
        record.createdAt
          ? new Date(record.createdAt).toLocaleDateString()
          : "-",
    },
    {
      title: "Update",
      render: (_: unknown, record: Department) => (
        <Button
          type="link"
          onClick={async () => {
            const res = await getDepartmentById(record._id);
            const dep = res?.data?.data || res?.data;

            setFormData({
              name: dep.name || "",
              description: dep.description || "",
              head: dep.head || null,
              teams: dep.teams || [],
            });

            setEditDepartmentId(record._id);
            setDrawerTitle("Update Department");
            setDrawerOpen(true);
          }}
        >
          Update
        </Button>
      ),
    },
    {
      title: "Delete",
      render: (_: unknown, record: Department) => (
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
        title="Departments"
        extra={
          <div style={{ display: "flex", gap: 10 }}>
            <Input
              placeholder="Search by department or head"
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 250 }}
            />
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setDrawerTitle("Create Department");
                setEditDepartmentId(null);
                setFormData({
                  name: "",
                  description: "",
                  head: null,
                  teams: [],
                });
                setErrors({});
                setDrawerOpen(true);
              }}
            >
              Create Department
            </Button>
          </div>
        }
      >
        <Table
          loading={loading}
          columns={columns}
          dataSource={filteredUsers}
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
        {/* Department Name */}
        <div>
          <label>Department Name *</label>
          <Input name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        {/* Description */}
        <div style={{ marginTop: 15 }}>
          <label>Description *</label>
          <Input
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && (
            <div style={{ color: "red" }}>{errors.description}</div>
          )}
        </div>

        {/* Department Head */}
        <div style={{ marginTop: 15 }}>
          <label>Department Head *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.head?._id}
            onChange={(value) => {
              const selected = users.find((u) => u._id === value);
              if (selected) {
                setFormData({
                  ...formData,
                  head: { _id: selected._id, name: selected.name },
                });
              }
            }}
          >
            {users.map((u) => (
              <Option key={u._id} value={u._id}>
                {u.name}
              </Option>
            ))}
          </Select>
          {errors.head && <div style={{ color: "red" }}>{errors.head}</div>}
        </div>

        {/* Teams */}
        <div style={{ marginTop: 15 }}>
          <label>Teams *</label>
          <Select
            mode="multiple"
            style={{ width: "100%" }}
            value={formData.teams.map((t) => t._id)}
            onChange={(values) => {
              const selectedTeams = teams.filter((t) => values.includes(t._id));

              setFormData({
                ...formData,
                teams: selectedTeams.map((t) => ({
                  _id: t._id,
                  name: t.name,
                })),
              });
            }}
          >
            {teams.map((t) => (
              <Option key={t._id} value={t._id}>
                {t.name}
              </Option>
            ))}
          </Select>
          {errors.teams && <div style={{ color: "red" }}>{errors.teams}</div>}
        </div>

        <Button
          type="primary"
          block
          style={{ marginTop: 25 }}
          onClick={handleSaveDepartment}
        >
          Save
        </Button>
      </Drawer>
    </>
  );
}
