"use client";

import { useState, useEffect } from "react";
import {
  Card,
  Table,
  Button,
  Input,
  Drawer,
  Switch,
  message,
  Select,
  Space,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
  getAllUsers,
  createUser,
  updateUser,
  getUserById,
  toggleUserStatus,
} from "@/services/userService/user.service";

import { getAllDepartments } from "@/services/departmentService/department.service";
import { getAllTeams } from "@/services/teamService/team.service";

const { Option } = Select;

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [departments, setDepartments] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTitle, setDrawerTitle] = useState("");
  const [editUserId, setEditUserId] = useState<string | null>(null);

  const [searchText, setSearchText] = useState("");

  // ------------------ FETCH USERS ------------------
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getAllUsers();
      const data = res?.data?.data || res?.data || [];
      setUsers(data);
      setFilteredUsers(data);
    } catch {
      message.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // ------------------ FETCH DROPDOWNS ------------------
  const fetchDropdowns = async () => {
    const dep = await getAllDepartments();
    const tm = await getAllTeams();

    setDepartments(dep?.data?.data || dep?.data || []);
    setTeams(tm?.data?.data || tm?.data || []);
  };

  useEffect(() => {
    fetchUsers();
    fetchDropdowns();
  }, []);

  // ------------------ SEARCH ------------------
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!searchText) {
        setFilteredUsers(users);
      } else {
        const filtered = users.filter(
          (u) =>
            u.name?.toLowerCase().includes(searchText.toLowerCase()) ||
            u.email?.toLowerCase().includes(searchText.toLowerCase()),
        );
        setFilteredUsers(filtered);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText, users]);

  // ------------------ FORMIK ------------------
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      department: null as any,
      team: null as any,
      role: "user",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: editUserId
        ? Yup.string()
        : Yup.string().required("Password is required"),
      department: Yup.object().required("Department is required"),
      team: Yup.object().required("Team is required"),
      role: Yup.string().required("Role is required"),
    }),
    onSubmit: async (values) => {
      try {
        const payload = {
          name: values.name,
          email: values.email,
          password: values.password,
          role: values.role,
          department: values.department,
          teams: values.team ? [values.team] : [],
        };

        if (editUserId) {
          await updateUser(editUserId, payload);
          message.success("User Updated");
        } else {
          await createUser(payload);
          message.success("User Created");
        }

        setDrawerOpen(false);
        setEditUserId(null);
        formik.resetForm();
        fetchUsers();
      } catch {
        message.error("Operation failed");
      }
    },
  });

  // ------------------ TABLE COLUMNS ------------------
  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Department",
      render: (_: any, record: any) => record.department?.name || "-",
    },
    {
      title: "Team",
      render: (_: any, record: any) =>
        record.teams && record.teams.length > 0
          ? record.teams.map((t: any) => t.name).join(", ")
          : "-",
    },
    { title: "Role", dataIndex: "role" },
    {
      title: "Status",
      render: (_: any, record: any) => (
        <Switch
          checked={!record.isActive}
          checkedChildren="Active"
          unCheckedChildren="Blocked"
          onChange={async () => {
            try {
              setUsers((prev) =>
                prev.map((u) =>
                  u._id === record._id ? { ...u, isActive: !u.isActive } : u,
                ),
              );

              setFilteredUsers((prev) =>
                prev.map((u) =>
                  u._id === record._id ? { ...u, isActive: !u.isActive } : u,
                ),
              );

              await toggleUserStatus(record._id);
            } catch {
              message.error("Failed to toggle status");
              fetchUsers();
            }
          }}
        />
      ),
    },
    {
      title: "Update",
      render: (_: any, record: any) => (
        <Button
          type="link"
          onClick={async () => {
            const res = await getUserById(record._id);
            const user = res?.data?.data || res?.data;

            formik.setValues({
              name: user.name || "",
              email: user.email || "",
              password: "",
              department: user.department || null,
              team: user.teams?.[0] || null,
              role: user.role || "user",
            });

            setEditUserId(record._id);
            setDrawerTitle("Update User");
            setDrawerOpen(true);
          }}
        >
          Update
        </Button>
      ),
    },
  ];

  return (
    <>
      <Card
        title="Users"
        extra={
          <Space>
            <Input
              placeholder="Search by name or email"
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 250 }}
            />
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setDrawerTitle("Create User");
                setEditUserId(null);
                formik.resetForm();
                setDrawerOpen(true);
              }}
            >
              Create User
            </Button>
          </Space>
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
        <form onSubmit={formik.handleSubmit}>
          {/* Name */}
          <div style={{ marginTop: 10 }}>
            <label>Name *</label>
            <Input {...formik.getFieldProps("name")} />
            {formik.touched.name && formik.errors.name && (
              <div style={{ color: "red" }}>{formik.errors.name}</div>
            )}
          </div>

          {/* Email */}
          <div style={{ marginTop: 15 }}>
            <label>Email *</label>
            <Input {...formik.getFieldProps("email")} />
            {formik.touched.email && formik.errors.email && (
              <div style={{ color: "red" }}>{formik.errors.email}</div>
            )}
          </div>

          {/* Password */}
          {!editUserId && (
            <div style={{ marginTop: 15 }}>
              <label>Password *</label>
              <Input.Password {...formik.getFieldProps("password")} />
              {formik.touched.password && formik.errors.password && (
                <div style={{ color: "red" }}>{formik.errors.password}</div>
              )}
            </div>
          )}

          {/* Department */}
          <div style={{ marginTop: 15 }}>
            <label>Department *</label>
            <Select
              style={{ width: "100%" }}
              value={formik.values.department?._id}
              onChange={(value) => {
                const selected = departments.find((d) => d._id === value);
                if (selected) {
                  formik.setFieldValue("department", {
                    _id: selected._id,
                    name: selected.name,
                  });
                }
              }}
            >
              {departments.map((d) => (
                <Option key={d._id} value={d._id}>
                  {d.name}
                </Option>
              ))}
            </Select>
            {formik.touched.department && formik.errors.department && (
              <div style={{ color: "red" }}>
                {formik.errors.department as string}
              </div>
            )}
          </div>

          {/* Team */}
          <div style={{ marginTop: 15 }}>
            <label>Team *</label>
            <Select
              style={{ width: "100%" }}
              value={formik.values.team?._id}
              onChange={(value) => {
                const selected = teams.find((t) => t._id === value);
                if (selected) {
                  formik.setFieldValue("team", {
                    _id: selected._id,
                    name: selected.name,
                  });
                }
              }}
            >
              {teams.map((t) => (
                <Option key={t._id} value={t._id}>
                  {t.name}
                </Option>
              ))}
            </Select>
            {formik.touched.team && formik.errors.team && (
              <div style={{ color: "red" }}>{formik.errors.team as string}</div>
            )}
          </div>

          {/* Role */}
          <div style={{ marginTop: 15 }}>
            <label>Role *</label>
            <Select
              style={{ width: "100%" }}
              value={formik.values.role}
              onChange={(value) => formik.setFieldValue("role", value)}
            >
              <Option value="user">User</Option>
              <Option value="admin">Admin</Option>
            </Select>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            block
            style={{ marginTop: 25 }}
          >
            Save
          </Button>
        </form>
      </Drawer>
    </>
  );
}
