import { useEffect, useState, type ReactNode } from "react";
import {
  AppContext,
  type DrawerState,
  type OpenDrawer,
  type SaveStatus,
  type UiState,
} from "./AppContext";
import type { CurrentPalette, DeleteStatus, SavedPalette } from "../types";
import { getCurrentUser } from "../api/auth";
import { ApiError } from "../api/client";
import { useMediaQuery } from "../hooks/useMediaQuery";

export function AppProvider({ children }: { children: ReactNode }) {
  const [loggedInUser, setLoggedInUser] = useState<string>();
  const [uiState, setUiState] = useState<UiState>("empty");
  const [currentPalette, setCurrentPalette] = useState<CurrentPalette | null>(
    null,
  );
  const [pendingSave, setPendingSave] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [userPalettes, setUserPalettes] = useState<SavedPalette[]>([]);
  const [deleteStatus, setDeleteStatus] = useState<DeleteStatus>("idle");
  const [pendingDelete, setPendingDelete] = useState<string>();
  const [openDrawer, setOpenDrawer] = useState<OpenDrawer>(null);
  const [wordsDrawerOpen, setWordsDrawerOpen] = useState<DrawerState>(null);
  const [paletteDrawerOpen, setPaletteDrawerOpen] = useState<DrawerState>(null);
  const isLargeScreen = useMediaQuery("(min-width: 900px)");

  useEffect(() => {
    getCurrentUser()
      .then((user) => setLoggedInUser(user.email))
      .catch((error) => {
        if (error instanceof ApiError && error.status === 401) return;
        console.error("Couldn't check login status:", error);
      });
  }, []);

  return (
    <AppContext
      value={{
        uiState,
        setUiState,
        loggedInUser,
        setLoggedInUser,
        currentPalette,
        setCurrentPalette,
        pendingSave,
        setPendingSave,
        saveStatus,
        setSaveStatus,
        userPalettes,
        setUserPalettes,
        deleteStatus,
        setDeleteStatus,
        pendingDelete,
        setPendingDelete,
        openDrawer,
        setOpenDrawer,
        wordsDrawerOpen,
        setWordsDrawerOpen,
        paletteDrawerOpen,
        setPaletteDrawerOpen,
        isLargeScreen,
      }}
    >
      {children}
    </AppContext>
  );
}
