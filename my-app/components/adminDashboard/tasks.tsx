"use client";

import { useState, useEffect } from "react";
import { Card, Table, Button, Input, Drawer, Select, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";

import {
  getAllTasks,
  createTask,
  updateTask,
  getTaskById,
  Task,
  TaskStatus,
  TaskPriority,
  EscalationLevel,
  CreateTaskDTO,
} from "@/services/taskService/task.service";

import { getAllDepartments } from "@/services/departmentService/department.service";
import { getAllTeams } from "@/services/teamService/team.service";
import { getAllUsers } from "@/services/userService/user.service";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const [departments, setDepartments] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTitle, setDrawerTitle] = useState("");
  const [editTaskId, setEditTaskId] = useState<string | null>(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const initialFormState: CreateTaskDTO = {
    title: "",
    description: "",
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM,
    escalationLevel: EscalationLevel.LOW,
    department: { _id: "", name: "" },
    team: { _id: "", name: "" },
    assignedTo: [],
    owner: { _id: "", name: "" },
    dependencies: [],
    createdBy: { _id: "", name: "" },
  };

  const [formData, setFormData] = useState<CreateTaskDTO>(initialFormState);

  /* ================= Fetch ================= */
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await getAllTasks();
      setTasks(res.data?.data || res.data || []);
    } catch {
      message.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [refreshFlag]);

  useEffect(() => {
    const fetchDropdownData = async () => {
      const [deptRes, teamRes, userRes] = await Promise.all([
        getAllDepartments(),
        getAllTeams(),
        getAllUsers(),
      ]);

      setDepartments(deptRes.data?.data || deptRes.data || []);
      setTeams(teamRes.data?.data || teamRes.data || []);
      setUsers(userRes.data?.data || userRes.data || []);
    };

    fetchDropdownData();
  }, []);

  /* ================= Validation ================= */
  const validateForm = () => {
    if (!formData.title.trim()) return "Title is required";
    if (!formData.description.trim()) return "Description is required";
    if (!formData.status) return "Status is required";
    if (!formData.priority) return "Priority is required";
    if (!formData.escalationLevel) return "Escalation Level is required";
    if (!formData.department?._id) return "Department is required";
    if (!formData.team?._id) return "Team is required";
    if (!formData.assignedTo?.length)
      return "At least one Assigned User is required";
    if (!formData.owner?._id) return "Owner is required";
    return null;
  };

  /* ================= Save ================= */
  const handleSaveTask = async () => {
    const error = validateForm();
    if (error) {
      message.error(error);
      return;
    }

    try {
      const loggedUser = JSON.parse(localStorage.getItem("user") || "{}");

      const payload = {
        ...formData,
        department: {
          _id: formData.department._id,
          name: formData.department.name,
        },
        team: {
          _id: formData.team._id,
          name: formData.team.name,
        },
        assignedTo: formData.assignedTo.map((u) => ({
          _id: u._id,
          name: u.name,
        })),
        owner: {
          _id: formData.owner._id,
          name: formData.owner.name,
        },
        createdBy: {
          _id: loggedUser?._id,
          name: loggedUser?.name,
        },
        updatedBy: {
          _id: loggedUser?._id,
          name: loggedUser?.name,
        },
      };

      if (editTaskId) {
        await updateTask(editTaskId, payload);
        message.success("Task Updated");
      } else {
        await createTask(payload);
        message.success("Task Created");
      }

      setDrawerOpen(false);
      setEditTaskId(null);
      setFormData(initialFormState);
      setRefreshFlag(!refreshFlag);
    } catch {
      message.error("Operation failed");
    }
  };

  /* ================= Columns ================= */
  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Status", dataIndex: "status" },
    { title: "Priority", dataIndex: "priority" },
    {
      title: "Department",
      render: (_: any, record: Task) => record.department?.name || "-",
    },
    {
      title: "Team",
      render: (_: any, record: Task) => record.team?.name || "-",
    },
    {
      title: "Update",
      render: (_: any, record: Task) => (
        <Button
          type="link"
          onClick={async () => {
            const res = await getTaskById(record._id);
            const data = res.data?.data || res.data;

            setFormData(data);
            setEditTaskId(record._id);
            setDrawerTitle("Update Task");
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
        title="Tasks"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setDrawerTitle("Create Task");
              setEditTaskId(null);
              setFormData(initialFormState);
              setDrawerOpen(true);
            }}
          >
            Create Task
          </Button>
        }
      >
        <Table
          loading={loading}
          columns={columns}
          dataSource={tasks}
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
        {/* Title */}
        <div style={{ marginBottom: 10 }}>
          <label>Title *</label>
          <Input
            name="title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
        </div>

        {/* Description */}
        <div style={{ marginBottom: 10 }}>
          <label>Description *</label>
          <Input
            name="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        {/* Status */}
        <div style={{ marginBottom: 10 }}>
          <label>Status *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.status}
            onChange={(value) => setFormData({ ...formData, status: value })}
            options={Object.values(TaskStatus).map((s) => ({
              label: s,
              value: s,
            }))}
          />
        </div>

        {/* Priority */}
        <div style={{ marginBottom: 10 }}>
          <label>Priority *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.priority}
            onChange={(value) => setFormData({ ...formData, priority: value })}
            options={Object.values(TaskPriority).map((p) => ({
              label: p,
              value: p,
            }))}
          />
        </div>

        {/* Escalation */}
        <div style={{ marginBottom: 10 }}>
          <label>Escalation Level *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.escalationLevel}
            onChange={(value) =>
              setFormData({ ...formData, escalationLevel: value })
            }
            options={Object.values(EscalationLevel).map((e) => ({
              label: e,
              value: e,
            }))}
          />
        </div>

        {/* Department */}
        <div style={{ marginBottom: 10 }}>
          <label>Department *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.department?._id || undefined}
            onChange={(value) => {
              const selected = departments.find((d) => d._id === value);
              setFormData({ ...formData, department: selected });
            }}
            options={departments.map((d) => ({
              label: d.name,
              value: d._id,
            }))}
          />
        </div>

        {/* Team */}
        <div style={{ marginBottom: 10 }}>
          <label>Team *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.team?._id || undefined}
            onChange={(value) => {
              const selected = teams.find((t) => t._id === value);
              setFormData({ ...formData, team: selected });
            }}
            options={teams.map((t) => ({
              label: t.name,
              value: t._id,
            }))}
          />
        </div>

        {/* Assigned Users */}
        <div style={{ marginBottom: 10 }}>
          <label>Assigned Users *</label>
          <Select
            mode="multiple"
            style={{ width: "100%" }}
            value={formData.assignedTo?.map((u) => u._id)}
            onChange={(values) => {
              const selectedUsers = users.filter((u) => values.includes(u._id));
              setFormData({ ...formData, assignedTo: selectedUsers });
            }}
            options={users.map((u) => ({
              label: u.name,
              value: u._id,
            }))}
          />
        </div>

        {/* Owner */}
        <div style={{ marginBottom: 10 }}>
          <label>Owner *</label>
          <Select
            style={{ width: "100%" }}
            value={formData.owner?._id || undefined}
            onChange={(value) => {
              const selected = users.find((u) => u._id === value);
              setFormData({ ...formData, owner: selected });
            }}
            options={users.map((u) => ({
              label: u.name,
              value: u._id,
            }))}
          />
        </div>

        <Button type="primary" block onClick={handleSaveTask}>
          Save
        </Button>
      </Drawer>
    </>
  );
}
