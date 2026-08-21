import { useState, useEffect } from "react";
import { tagService } from "@/services/tagService";

export const useTags = () => {
    const [tags, setTags] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTags = async () => {
        setLoading(true);
        try {
            const data = await tagService.getAll();
            setTags(data);
        } catch (error) {
            console.error("Fetch tags error:", error);
        } finally {
            setLoading(false);
        }
    };

    const addTag = async (name: string, color: string = "#808080") => {
        try {
            const newTag = await tagService.create({ name, color });
            setTags([...tags, newTag]);
            return newTag;
        } catch (error) {
            console.error("Create tag error:", error);
            throw error;
        }
    };

    useEffect(() => {
        fetchTags();
    }, []);

    return { tags, loading, fetchTags, addTag };
};
