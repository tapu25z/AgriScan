"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Sprout } from "lucide-react";
import { HEALTHY_CONDITION, DEFAULT_PLANT_NAME } from "@agri-scan/shared";
import { useT } from "@/context/I18nContext";
import { useScan } from "../../hooks/useScan";
import { useMyGarden } from "../../hooks/useMyGarden";
import { useAuth } from "@/hooks/useAuth";
import { UploadView } from "./upload/UploadView";
import { AnalyzingView } from "./upload/AnalyzingView";
import { ResultView } from "./result/ResultView";
import { GardenOverview } from "./overview/GardenOverview";
import { TrackingView } from "./tracking/TrackingView";
function normalizeText(value) {
    return value?.trim()?.replace(/\s+/g, " ") || "";
}
/**
 * Trả về GIÁ TRỊ lưu vào `currentCondition` — không phải nhãn hiển thị,
 * nên dùng HEALTHY_CONDITION chứ không đi qua t().
 */
function extractDiseaseName(result) {
    return normalizeText(result?.topDisease?.name) || HEALTHY_CONDITION;
}
function extractPlantName(result) {
    const disease = result?.topDisease;
    const commonName = normalizeText(disease?.commonName);
    if (commonName) {
        const cleaned = commonName.replace(/\(.*?\)/g, "").trim();
        if (cleaned)
            return cleaned;
    }
    const diseaseName = normalizeText(disease?.name);
    if (diseaseName) {
        const parts = diseaseName.split(" ");
        if (parts.length > 1)
            return parts[0];
    }
    return DEFAULT_PLANT_NAME;
}
function getDefaultGoalFromDisease(diseaseName) {
    const normalized = diseaseName.toLowerCase();
    if (normalized === "khỏe mạnh" ||
        normalized === "khoe manh" ||
        normalized === "healthy" ||
        normalized === "normal") {
        return "MAINTAIN";
    }
    return "HEAL_DISEASE";
}
// KEY i18n — AnalyzingView tự gọi t() khi hiển thị
const ANALYZING_MESSAGES = [
    "myGarden.analyzingStep1",
    "myGarden.analyzingStep2",
    "myGarden.analyzingStep3",
    "myGarden.analyzingStep4",
];
export function MyGardenPage() {
    const t = useT();
    const { user } = useAuth();
    const router = useRouter();
    const fileInputRef = useRef(null);
    const [step, setStep] = useState("OVERVIEW");
    const [activeTab, setActiveTab] = useState("TRACKING");
    const [selectedPlant, setSelectedPlant] = useState(null);
    const [toast, setToast] = useState(null);
    const [scanResult, setScanResult] = useState(null);
    const [isViewingTracked, setIsViewingTracked] = useState(false);
    const [isUpdatingTracked, setIsUpdatingTracked] = useState(false);
    const [analyzingText, setAnalyzingText] = useState(ANALYZING_MESSAGES[0]);
    const showToast = useCallback((message, type = "success") => {
        if (message) setToast({ message, type });
    }, []);
    const { scan, error: scanError } = useScan();
    const { garden, isLoading, isAdding, fetchGarden, addPlant, removePlant, checkIn, } = useMyGarden();
    useEffect(() => {
        if (user)
            fetchGarden();
    }, [fetchGarden, user]);
    useEffect(() => {
        if (!toast) return;
        const timeout = window.setTimeout(() => setToast(null), 4000);
        return () => window.clearTimeout(timeout);
    }, [toast]);
    useEffect(() => {
        if (step !== "ANALYZING")
            return;
        let index = 0;
        const interval = window.setInterval(() => {
            index = (index + 1) % ANALYZING_MESSAGES.length;
            setAnalyzingText(ANALYZING_MESSAGES[index]);
        }, 1400);
        return () => window.clearInterval(interval);
    }, [step]);
    const trackedPlants = useMemo(() => garden || [], [garden]);
    const handleReset = () => {
        setSelectedPlant(null);
        setScanResult(null);
        setIsViewingTracked(false);
        setIsUpdatingTracked(false);
        setStep("OVERVIEW");
    };
    const handleViewTrackedPlant = (plant) => {
        setSelectedPlant(plant);
        setScanResult(null);
        setIsViewingTracked(true);
        setIsUpdatingTracked(false);
        setStep("RESULT");
    };
    const handleTrackPlant = (plant) => {
        setSelectedPlant(plant);
        setScanResult(null);
        setIsViewingTracked(true);
        setIsUpdatingTracked(false);
        setStep("TRACKING");
    };
    const handleRemovePlant = async (id) => {
        const ok = await removePlant(id);
        if (!ok) {
            showToast(t("myGarden.deleteFailed"), "error");
            return;
        }
        showToast(t("myGarden.deleted"));
        setSelectedPlant(null);
        setScanResult(null);
        setIsViewingTracked(false);
        setIsUpdatingTracked(false);
        setStep("OVERVIEW");
    };
    const handleAddToGarden = async () => {
        if (!selectedPlant)
            return;
        const defaultGoal = getDefaultGoalFromDisease(normalizeText(selectedPlant.currentCondition));
        // Hai giá trị này đi vào payload addPlant → là DỮ LIỆU, không dịch
        const diseaseName = normalizeText(selectedPlant.currentCondition) || HEALTHY_CONDITION;
        const plantName = normalizeText(selectedPlant.aiLabel) ||
            normalizeText(selectedPlant.customName) ||
            DEFAULT_PLANT_NAME;
        const lat = 10.7769;
        const lon = 106.7009;
        const result = await addPlant({
            plantName,
            diseaseName,
            imageUrl: selectedPlant.imageUrl,
            customName: selectedPlant.customName,
            userGoal: defaultGoal,
            lat,
            lon,
        });
        if (!result) {
            showToast(t("myGarden.addFailed"), "error");
            return;
        }
        setSelectedPlant(result);
        setIsViewingTracked(true);
        setStep("TRACKING");
        showToast(t("myGarden.added"));
    };
    const handleUpdateTrackedPlant = () => {
        if (!selectedPlant)
            return;
        setIsUpdatingTracked(true);
        setStep("UPLOAD");
    };
    const handleRealUpload = async (file) => {
        setAnalyzingText(ANALYZING_MESSAGES[0]);
        setStep("ANALYZING");
        try {
            const result = await scan(file);
            if (!result || result.status !== "COMPLETED") {
                showToast(t("myGarden.analyzeFailed"), "error");
                setStep("UPLOAD");
                return;
            }
            setScanResult(result);
            if (isUpdatingTracked && selectedPlant?._id) {
                const lat = 10.7769;
                const lon = 106.7009;
                const imageUrl = result.imageUrl || selectedPlant.imageUrl || "/placeholder-plant.png";
                const currentDay = (selectedPlant.careRoadmap?.find((task) => !task.isCompleted)?.day ??
                    selectedPlant.currentStageIndex + 1) ||
                    1;
                const checkInResult = await checkIn(selectedPlant._id, {
                    currentDay,
                    imageUrl,
                    lat,
                    lon,
                });
                if (!checkInResult) {
                    showToast(t("myGarden.updateConditionFailed"), "error");
                    setIsUpdatingTracked(false);
                    setStep("TRACKING");
                    return;
                }
                setSelectedPlant((prev) => prev
                    ? {
                        ...prev,
                        imageUrl,
                        currentCondition: extractDiseaseName(result),
                        progressPercentage: checkInResult.progressPercentage ?? prev.progressPercentage,
                        status: checkInResult.status ??
                            prev.status,
                        lastInteractionDate: new Date().toISOString(),
                    }
                    : prev);
                setIsUpdatingTracked(false);
                setStep("TRACKING");
                showToast(checkInResult.message || t("myGarden.conditionUpdated"));
                return;
            }
            const diseaseName = extractDiseaseName(result);
            const plantName = extractPlantName(result);
            const scannedPlant = {
                _id: result.scanHistoryId || crypto.randomUUID(),
                userId: "",
                aiLabel: plantName,
                imageUrl: result.imageUrl,
                plantInfo: null,
                customName: plantName,
                userGoal: getDefaultGoalFromDisease(diseaseName),
                currentCondition: diseaseName,
                roadmapSummary: "",
                growthStages: [],
                currentStageIndex: 0,
                progressPercentage: 0,
                lastInteractionDate: new Date().toISOString(),
                careRoadmap: [],
                status: "IN_PROGRESS",
            };
            setSelectedPlant(scannedPlant);
            setIsViewingTracked(false);
            setIsUpdatingTracked(false);
            setStep("RESULT");
        }
        catch {
            showToast(t("myGarden.connectionError"), "error");
            setIsUpdatingTracked(false);
            setStep("UPLOAD");
        }
    };
    if (!user) {
        return (<div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Sprout size={30}/></div>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-[#20352b]">{t("myGarden.signInTitle")}</h1>
        <p className="mt-3 leading-7 text-[#718078]">{t("myGarden.signInDescription")}</p>
        <button onClick={() => router.push("/login?redirect=%2Fmy-garden")} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#078653] px-6 py-3 font-bold text-white transition hover:bg-[#067247]">{t("nav.login")}</button>
      </div>);
    }
    return (<div className={user ? "relative min-h-[calc(100vh-4rem)] bg-[#f8f6f0]" : "relative min-h-screen bg-[#f8f6f0] pt-16"}>
      {toast && <div role={toast.type === "error" ? "alert" : "status"} aria-live="polite" className={`fixed bottom-5 right-5 z-[100] max-w-sm rounded-2xl px-5 py-4 text-sm font-semibold shadow-xl ${toast.type === "error" ? "bg-red-700 text-white" : "bg-emerald-800 text-white"}`}>{toast.message}</div>}
      {scanError && step === "UPLOAD" && <div role="alert" className="mx-auto mt-4 max-w-xl rounded-2xl bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">{t(scanError)}</div>}
      {step === "OVERVIEW" && (<GardenOverview trackedPlants={trackedPlants} activeTab={activeTab} setActiveTab={setActiveTab} setStep={setStep} setSelectedPlant={setSelectedPlant} setIsViewingTracked={setIsViewingTracked} handleRemovePlant={handleRemovePlant} handleTrackPlant={handleTrackPlant} handleViewTrackedPlant={handleViewTrackedPlant} navigate={router.push} isLoading={isLoading}/>)}

      {step === "UPLOAD" && (<UploadView onBack={isUpdatingTracked ? () => setStep("TRACKING") : handleReset} handleRealUpload={handleRealUpload} fileInputRef={fileInputRef}/>)}

      {step === "ANALYZING" && (<AnalyzingView analyzingText={isAdding
                ? "myGarden.buildingSchedule"
                : isUpdatingTracked
                    ? "myGarden.updatingCondition"
                    : analyzingText}/>)}

      {step === "RESULT" && (<ResultView selectedPlant={selectedPlant} isViewingTracked={isViewingTracked} handleReset={handleReset} handleRemovePlant={handleRemovePlant} handleAddToGarden={handleAddToGarden}/>)}

      {step === "TRACKING" && (<TrackingView plant={selectedPlant} onBack={handleReset} onUpdatePhoto={handleUpdateTrackedPlant}/>)}
    </div>);
}
