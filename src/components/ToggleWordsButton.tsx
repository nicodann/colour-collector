import { useAppContext } from "../context/useAppContext";

export default function ToggleWordsButton() {
  const { wordsDrawerOpen, setWordsDrawerOpen } = useAppContext();
  return (
    <button
      aria-expanded={wordsDrawerOpen ? true : false}
      aria-controls="paletteWords"
      aria-label={wordsDrawerOpen ? "Hide palette words" : "Show palette words"}
      onClick={() =>
        setWordsDrawerOpen((prev) => (prev ? null : { auto: false }))
      }
    >
      toggle words
    </button>
  );
}
