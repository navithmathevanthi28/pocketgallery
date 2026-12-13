import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import {
  getSetting,
  setSetting,
} from "../db/settingsStorage";

import {
  normalTheme,
  contrastTheme,
} from "../theme";

type SettingsContextType = {
  highContrast: boolean;
  dataSaver: boolean;
  ready: boolean;
  message: string;
  theme: typeof normalTheme;
  changeContrast: (value: boolean) => Promise<void>;
  changeDataSaver: (value: boolean) => Promise<void>;
};

const SettingsContext =
  createContext<SettingsContextType | null>(null);

export function SettingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [highContrast, setHighContrast] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const contrast = await getSetting(
          "highContrast", "false"
        );

        const saver = await getSetting(
          "dataSaver", "false"
        );

        setHighContrast(contrast === "true");
        setDataSaver(saver === "true");
      } catch {
        setMessage("Could not load settings.");
      } finally {
        setReady(true);
      }
    }

    load();
  }, []);

  const changeContrast = async (value: boolean) => {
    try {
      await setSetting("highContrast", String(value));
      setHighContrast(value);
      setMessage("Settings saved.");
    } catch {
      setMessage("Could not save setting. Try again.");
    }
  };

  const changeDataSaver = async (value: boolean) => {
    try {
      await setSetting("dataSaver", String(value));
      setDataSaver(value);
      setMessage("Settings saved.");
    } catch {
      setMessage("Could not save setting. Try again.");
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        highContrast,
        dataSaver,
        ready,
        message,
        theme: highContrast
          ? contrastTheme
          : normalTheme,
        changeContrast,
        changeDataSaver,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error("SettingsProvider is missing");
  }

  return context;
}
