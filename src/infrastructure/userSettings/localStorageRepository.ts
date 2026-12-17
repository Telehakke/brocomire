import {
  createUserSettings,
  type UserSettings,
} from "../../domain/models/userSettings/userSettings";
import type { UserSettingsRepository } from "../../domain/models/userSettings/userSettingsRepository";

export class LocalStorageRepository implements UserSettingsRepository {
  private readonly KEY = "brocomire";

  load(): UserSettings {
    const data = window.localStorage.getItem(this.KEY);
    if (data == null) return createUserSettings();
    return createUserSettings(JSON.parse(data));
  }

  save(userSetting: UserSettings): void {
    window.localStorage.setItem(this.KEY, JSON.stringify(userSetting));
  }
}
