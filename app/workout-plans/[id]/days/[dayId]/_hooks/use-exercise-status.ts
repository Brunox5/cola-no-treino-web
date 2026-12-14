"use client";

import dayjs from "dayjs";
import { useCallback, useSyncExternalStore } from "react";

export type ExerciseStatus = "pending" | "done" | "failed";

export type ExerciseResult = Exclude<ExerciseStatus, "pending">;

const STATUS_CHANGE_EVENT = "exercise-status-change";

const buildStorageKey = (exerciseId: string) =>
  `cola-no-treino:exercise-status:${exerciseId}:${dayjs().format("YYYY-MM-DD")}`;

export const readExerciseStatus = (exerciseId: string): ExerciseStatus => {
  try {
    const storedStatus = window.localStorage.getItem(
      buildStorageKey(exerciseId),
    );
    return storedStatus === "done" || storedStatus === "failed"
      ? storedStatus
      : "pending";
  } catch {
    return "pending";
  }
};

const writeStatus = (exerciseId: string, status: ExerciseStatus) => {
  try {
    const storageKey = buildStorageKey(exerciseId);
    if (status === "pending") {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, status);
    }
  } catch {
    return;
  } finally {
    window.dispatchEvent(new Event(STATUS_CHANGE_EVENT));
  }
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(STATUS_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(STATUS_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

export const useExerciseStatus = (exerciseId: string) => {
  const status = useSyncExternalStore(
    subscribe,
    () => readExerciseStatus(exerciseId),
    (): ExerciseStatus => "pending",
  );

  const toggleStatus = useCallback(
    (result: ExerciseResult) => {
      writeStatus(exerciseId, status === result ? "pending" : result);
    },
    [exerciseId, status],
  );

  return { status, toggleStatus };
};
