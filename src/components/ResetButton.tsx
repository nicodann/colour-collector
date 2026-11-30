import { useAppContext } from "../context/useAppContext";

export default function ResetButton() {
  const {
    setCurrentPalette,
    setPendingSave,
    setSaveStatus,
    setUiState,
    setOpenDrawer,
  } = useAppContext();

  return (
    <button
      id="reset"
      onClick={() => {
        setCurrentPalette(null);
        setPendingSave(false);
        setSaveStatus("idle");
        setUiState("empty");
        setOpenDrawer(null);
      }}
    >
      Reset Palette
    </button>
  );
}
