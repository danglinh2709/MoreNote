import { useState, useCallback } from "react";
import { taskService } from "@/services/taskService";

export const useTasks = (filters?: { noteId?: number }) => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async (params?: any) => {
    setLoading(true);
    try {
      const data = await taskService.getAll({ ...filters, ...params });
      setTasks(data);
    } catch (error) {
      console.error("Fetch tasks error:", error);
    } finally {
      setLoading(false);
    }
  }, [filters?.noteId]);

  const addTask = async (taskData: any) => {
    try {
      const newTask = await taskService.create(taskData);
      setTasks(prev => [newTask, ...prev]);
      return newTask;
    } catch (error) {
      console.error("Create task error:", error);
    }
  };

  const toggleTask = async (id: number) => {
    try {
      const result = await taskService.toggleComplete(id);
      setTasks(prev => prev.map(t => t.id === id ? { ...t, isCompleted: result.isCompleted } : t));
    } catch (error) {
      console.error("Toggle task error:", error);
    }
  };

  const updateTask = async (id: number, data: any) => {
    try {
      await taskService.update(id, data);
      setTasks(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    } catch (error) {
      console.error("Update task error:", error);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error("Delete task error:", error);
    }
  };

  return { tasks, loading, fetchTasks, addTask, toggleTask, updateTask, deleteTask };
};
