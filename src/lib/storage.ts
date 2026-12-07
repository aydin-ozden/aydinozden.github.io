/**
 * localStorage erişimi gizli pencerelerde, engellenmiş site verisinde veya
 * bazı tarayıcı ayarlarında hata fırlatabilir. Tüm erişimler try/catch içinde.
 */
export const safeStorage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* depolama kullanılamıyor: sessizce yok say */
    }
  },
};
