import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserSettings } from "../types/user.types";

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
