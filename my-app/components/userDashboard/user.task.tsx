"use client";

import { useEffect, useState } from "react";
import { Card, Table, Select, message } from "antd";

import { userTaskDeatils } from "../../services/userService/user.service2";
import {
  changeStatus,
  userDepartmentDetails,
} from "../../services/userService/user.service2";

export enum TaskStatus {
  TODO = "Todo",
  IN_PROGRESS = "In Progress",
  REVIEW = "Review",
  COMPLETED = "Completed",
  CANCELLED = "Cancelled",
}

const getStatusColor = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.TODO:
      return "#1890ff"; // blue
    case TaskStatus.IN_PROGRESS:
      return "#faad14"; // orange
    case TaskStatus.REVIEW:
      return "#722ed1"; // purple
    case TaskStatus.COMPLETED:
      return "#52c41a"; // green
    case TaskStatus.CANCELLED:
      return "#ff4d4f"; // red
    default:
      return "#000";
  }
};
export default function UserTasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await userTaskDeatils();
      const n = await userDepartmentDetails();
      console.log("n", n);
      const taskArray = Array.isArray(res?.data?.data?.assignedTasks)
        ? res.data.data.assignedTasks
        : [];

      setTasks(taskArray);
    } catch (error) {
      console.log(error);
      message.error("Failed to load tasks");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    try {
      setUpdatingId(taskId);

      await changeStatus(taskId, newStatus);

      message.success("Status Updated");

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task,
        ),
      );
    } catch (error) {
      console.log(error);
      message.error("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const columns = [
    { title: "Title", dataIndex: "title", width: 180, ellipsis: true },
    {
      title: "Description",
      dataIndex: "description",
      width: 220,
      ellipsis: true,
    },
    { title: "Priority", dataIndex: "priority", width: 120, ellipsis: true },
    {
      title: "Status",
      width: 180,
      render: (_: any, record: any) => (
        <Select
          value={record.status}
          style={{
            width: 160,
            fontWeight: 600,
            color: getStatusColor(record.status),
          }}
          loading={updatingId === record._id}
          disabled={updatingId === record._id}
          onChange={(value) =>
            handleStatusChange(record._id, value as TaskStatus)
          }
          options={Object.values(TaskStatus).map((status) => ({
            label: (
              <span
                style={{
                  color: getStatusColor(status as TaskStatus),
                  fontWeight: 600,
                }}
              >
                {status}
              </span>
            ),
            value: status,
          }))}
        />
      ),
    },
    {
      title: "Department",
      width: 120,
      ellipsis: true,
      render: (_: any, record: any) => record.department?.name || "-",
    },
    {
      title: "Team",
      width: 150,
      ellipsis: true,
      render: (_: any, record: any) => record.team?.name || "-",
    },
    {
      title: "Owner",
      width: 150,
      ellipsis: true,
      render: (_: any, record: any) => record.owner?.name || "-",
    },
    {
      title: "Created By",
      width: 150,
      ellipsis: true,
      render: (_: any, record: any) => record.createdBy?.name || "-",
    },

    {
      title: "Created At",
      width: 200,
      render: (_: any, record: any) =>
        record.createdAt
          ? new Date(record.createdAt).toLocaleString([], {
              year: "numeric",
              month: "short",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "-",
    },
  ];

  const filteredTasks =
    statusFilter === "All"
      ? tasks
      : tasks.filter((task) => task.status === statusFilter);

  return (
    <Card title="My Assigned Tasks">
      <div style={{ marginBottom: 16, width: 220 }}>
        <Select
          value={statusFilter}
          style={{ width: "100%" }}
          onChange={(value) => setStatusFilter(value)}
          options={[
            { label: "All Status", value: "All" },
            ...Object.values(TaskStatus).map((status) => ({
              label: status,
              value: status,
            })),
          ]}
        />
      </div>

      <Table
        loading={loading}
        columns={columns}
        dataSource={filteredTasks}
        rowKey="_id"
        pagination={{ pageSize: 20, showSizeChanger: false }}
        scroll={{ y: 330 }}
      />
    </Card>
  );
}
