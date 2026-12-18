import { useAppContext } from "../context/useAppContext";

export default function TogglePalettesButton() {
  const { paletteDrawerOpen, setPaletteDrawerOpen } = useAppContext();
  return (
    <button
      aria-expanded={paletteDrawerOpen ? true : false}
      aria-controls="paletteObjects"
      aria-label={
        paletteDrawerOpen ? "Hide palette objects" : "Show palette objects"
      }
      onClick={() =>
        setPaletteDrawerOpen((prev) => (prev ? null : { auto: false }))
      }
    >
      toggle palettes
    </button>
  );
}
