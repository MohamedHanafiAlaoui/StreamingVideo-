import { useAuth } from "../context/AuthContext";
import useLocalStorage from "./useLocalStorage";

export default function useMyList() {
    const { currentUser } = useAuth();

    const [lists, setLists] = useLocalStorage("myLists", {});

    const userList = currentUser ? lists[currentUser.id] || [] : [];

    const addToList = (video) => {
        if (!currentUser) return;

        setLists((prev) => {
            const existing = prev[currentUser.id] || [];

            if (existing.find((v) => v.id === video.id)) return prev;

            return {
                ...prev,
                [currentUser.id]: [...existing, video],
            };
        });
    };

    const removeFromList = (id) => {
        if (!currentUser) return;

        setLists((prev) => {
            const existing = prev[currentUser.id] || [];

            return {
                ...prev,
                [currentUser.id]: existing.filter((v) => v.id !== id),
            };
        });
    };

    return { list: userList, addToList, removeFromList };
}
