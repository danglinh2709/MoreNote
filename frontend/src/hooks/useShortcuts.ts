import { useState, useCallback, useEffect } from "react";
import { shortcutService } from "@/services/shortcutService";

export const useShortcuts = () => {
  const [shortcuts, setShortcuts] = useState<any[]>([]);

  const fetchShortcuts = useCallback(async () => {
    try {
      const data = await shortcutService.getAll();
      setShortcuts(data);
    } catch (error) {
      console.error("Fetch shortcuts error:", error);
    }
  }, []);

  const addShortcut = async (targetId: number, targetName: string, targetType: string) => {
    try {
      const newShortcut = await shortcutService.create({ targetId, targetName, targetType });
      setShortcuts(prev => [...prev, newShortcut]);
    } catch (error: any) {
      if (error?.response?.status === 409) return; // Already exists
      console.error("Add shortcut error:", error);
    }
  };

  const removeShortcut = async (id: number) => {
    try {
      await shortcutService.delete(id);
      setShortcuts(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      console.error("Remove shortcut error:", error);
    }
  };

  useEffect(() => {
    fetchShortcuts();
  }, [fetchShortcuts]);

  return { shortcuts, addShortcut, removeShortcut };
};
