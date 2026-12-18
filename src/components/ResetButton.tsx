import { useAppContext } from "../context/useAppContext";

export default function ResetButton() {
  const {
    setCurrentPalette,
    setPendingSave,
    setSaveStatus,
    setUiState,
    setWordsDrawerOpen,
    setPaletteDrawerOpen,
  } = useAppContext();

  const closeDrawers = () => {
    setWordsDrawerOpen(null);
    setPaletteDrawerOpen(null);
  };

  return (
    <button
      id="reset"
      onClick={() => {
        setCurrentPalette(null);
        setPendingSave(false);
        setSaveStatus("idle");
        setUiState("empty");
        closeDrawers();
      }}
    >
      Reset Palette
    </button>
  );
}
