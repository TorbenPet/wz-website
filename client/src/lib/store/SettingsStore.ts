import { create } from "zustand";
import { persist } from "zustand/middleware";

type UserSettings = {
  acc: string;
  firstName: string;
  lastName: string;
};

type SettingsStore = {
  user: UserSettings;
  setUserAcc: (user: UserSettings) => void;
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      user: {
        acc: "",
        firstName: "",
        lastName: "",
      },
      setUserAcc: (user: UserSettings) => {
        set(() => ({ user }));
      },
    }),
    { name: "settingsStore" }
  )
);
