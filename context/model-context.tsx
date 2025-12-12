"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { AI_MODELS } from "@/lib/models";
import { AIModel } from "@/types";

interface ModelContextType {
  models: AIModel[];
  selectedModels: string[];
  toggleModel: (modelId: string) => void;
  enableAllModels: () => void;
  disableAllModels: () => void;
  getEnabledModels: () => AIModel[];
}

const ModelContext = createContext<ModelContextType | undefined>(undefined);

export function ModelProvider({ children }: { children: React.ReactNode }) {
  const [models, setModels] = useState<AIModel[]>(AI_MODELS);

  const selectedModels = models
    .filter((m) => m.enabled)
    .map((m) => m.id);

  const toggleModel = useCallback((modelId: string) => {
    setModels((prev) =>
      prev.map((model) =>
        model.id === modelId ? { ...model, enabled: !model.enabled } : model
      )
    );
  }, []);

  const enableAllModels = useCallback(() => {
    setModels((prev) => prev.map((model) => ({ ...model, enabled: true })));
  }, []);

  const disableAllModels = useCallback(() => {
    setModels((prev) => prev.map((model) => ({ ...model, enabled: false })));
  }, []);

  const getEnabledModels = useCallback(() => {
    return models.filter((m) => m.enabled);
  }, [models]);

  return (
    <ModelContext.Provider
      value={{
        models,
        selectedModels,
        toggleModel,
        enableAllModels,
        disableAllModels,
        getEnabledModels,
      }}
    >
      {children}
    </ModelContext.Provider>
  );
}

export function useModels() {
  const context = useContext(ModelContext);
  if (context === undefined) {
    throw new Error("useModels must be used within a ModelProvider");
  }
  return context;
}
