import { useAppContext } from "../context/useAppContext";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";
import RegisterButton from "./RegisterButton";
import ResetButton from "./ResetButton";
import SavePaletteButton from "./SavePaletteButton";
import TogglePalettesButton from "./TogglePalettesButton";
import ToggleWordsButton from "./ToggleWordsButton";

export default function NavMenu() {
  const { loggedInUser, currentPalette, saveStatus, setSaveStatus } =
    useAppContext();

  return (
    <header id="navMenu">
      <div id="nav">
        {loggedInUser ? (
          <h1 className="overlay-text">{loggedInUser}</h1>
        ) : (
          <LoginButton />
        )}
        <RegisterButton />
        <LogoutButton />
        {currentPalette && (
          <>
            <ResetButton />
            {!currentPalette.id && <SavePaletteButton />}
            <p
              id="saveStatus"
              className={`
                ${saveStatus === "error" && "error"}
                ${saveStatus === "saving" && "saving"}
                ${saveStatus === "saved" && "saved"}
                `}
              role="alert"
              hidden={saveStatus === "idle"}
              onAnimationEnd={() => setSaveStatus("idle")}
            >
              {saveStatus}
            </p>
            <ToggleWordsButton />
          </>
        )}
        {loggedInUser && <TogglePalettesButton />}
      </div>
    </header>
  );
}
