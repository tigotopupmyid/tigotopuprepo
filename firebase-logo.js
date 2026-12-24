import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, RTDB_APPS_PATH } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function extractLogoUrl(data) {
  if (!data) return "";
  if (typeof data === "string") return data;
  return data.logoUrl || data.logo || data.icon || data.image || "";
}

export function loadAppInfo({ slug, fallbackName, fallbackDesc }) {
  const logoEl = document.getElementById("app-logo");
  const nameEl = document.getElementById("app-name");
  const descEl = document.getElementById("app-desc");

  if (nameEl) nameEl.textContent = fallbackName;
  if (descEl) descEl.textContent = fallbackDesc;

  const appRef = ref(db, `${RTDB_APPS_PATH}/${slug}`);
  onValue(
    appRef,
    (snapshot) => {
      if (!snapshot.exists()) return;
      const data = snapshot.val();

      if (typeof data === "object" && data !== null) {
        if (data.name && nameEl) nameEl.textContent = data.name;
        const desc = data.description || data.info || data.deskripsi;
        if (desc && descEl) descEl.textContent = desc;
      }

      const logoUrl = extractLogoUrl(data);
      if (logoEl && logoUrl) {
        logoEl.src = logoUrl;
      }
    },
    (error) => {
      console.error("Gagal membaca Realtime Database:", error);
    }
  );
}
