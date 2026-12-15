"use client";
import { useState, useCallback } from "react";
import { myGardenApi } from "@agri-scan/shared";
export function useMyGarden() {
    const [garden, setGarden] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [error, setError] = useState(null);
    const fetchGarden = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await myGardenApi.getUserGarden();
            setGarden(data || []);
        }
        catch (err) {
            // Message backend là câu hoàn chỉnh; fallback là key i18n — cả hai đều
            // đi qua t() ở nơi hiển thị (translate trả nguyên văn khi không thấy key)
            const msg = err?.response?.data?.message ?? "myGarden.loadGardenFailed";
            setError(msg);
        }
        finally {
            setIsLoading(false);
        }
    }, []);
    const addPlant = useCallback(async (payload) => {
        setIsAdding(true);
        setError(null);
        try {
            const res = await myGardenApi.addPlantToGarden(payload);
            setGarden((prev) => [res.data, ...prev]);
            return res.data;
        }
        catch (err) {
            const msg = err?.response?.data?.message ?? "myGarden.addPlantFailed";
            setError(msg);
            return null;
        }
        finally {
            setIsAdding(false);
        }
    }, []);
    const removePlant = useCallback(async (gardenId) => {
        setError(null);
        try {
            await myGardenApi.removePlant(gardenId);
            setGarden((prev) => prev.filter((p) => p._id !== gardenId));
            return true;
        }
        catch (err) {
            const msg = err?.response?.data?.message ?? "myGarden.deletePlantFailed";
            setError(msg);
            return false;
        }
    }, []);
    const checkIn = useCallback(async (gardenId, payload) => {
        setError(null);
        try {
            const res = await myGardenApi.dailyCheckIn(gardenId, payload);
            if (!res.requireRegeneration && res.progressPercentage !== undefined) {
                setGarden((prev) => prev.map((p) => p._id === gardenId
                    ? {
                        ...p,
                        progressPercentage: res.progressPercentage,
                        status: res.status ?? p.status,
                    }
                    : p));
            }
            return res;
        }
        catch (err) {
            const msg = err?.response?.data?.message ?? "myGarden.checkInFailed";
            setError(msg);
            return null;
        }
    }, []);
    return {
        garden,
        isLoading,
        isAdding,
        error,
        fetchGarden,
        addPlant,
        removePlant,
        checkIn,
    };
}
