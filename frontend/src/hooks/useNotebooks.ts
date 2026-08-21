import { useState, useEffect } from "react";
import { notebookService } from "@/services/notebookService";

export const useNotebooks = () => {
    const [notebooks, setNotebooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchNotebooks = async () => {
        setLoading(true);
        try {
            const data = await notebookService.getAll();
            setNotebooks(data);
        } catch (error) {
            console.error("Fetch notebooks error:", error);
        } finally {
            setLoading(false);
        }
    };

    const addNotebook = async (name: string) => {
        try {
            const newNotebook = await notebookService.create({ name });
            setNotebooks([...notebooks, newNotebook]);
            return newNotebook;
        } catch (error) {
            console.error("Create notebook error:", error);
            throw error;
        }
    };

    useEffect(() => {
        fetchNotebooks();
    }, []);

    return { notebooks, loading, fetchNotebooks, addNotebook };
};
