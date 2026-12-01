# TransLogix — Get Your Android App (.apk), Windows Desktop App (.exe) & Live Website

Everything in this folder shares **one unified app** (`web/`) that syncs in real time across Android, Windows Desktop, and Website via free Firebase Firestore.

---

## Easiest Method: Build All 3 Automatically in the Cloud (Free, No Android Studio Needed)

1. Create a free account at **github.com** and create a new repository (e.g. `translogix-app`).
2. Upload all files and folders from this ZIP (including the `.github` folder) to your repository.
3. In your GitHub repo, go to **Settings -> Pages -> Source** and select **GitHub Actions**.
4. Open the **Actions** tab and run **Build Website, Android APK & Windows Desktop EXE**:
   - **Live Website:** Published automatically at `https://<your-username>.github.io/translogix-app/`
   - **Android App:** Download **`TransLogix-Android-APK`** from the workflow Artifacts and install on your Android phone.
   - **Windows Desktop App:** Download **`TransLogix-Windows-Installer`** from the workflow Artifacts and run the `.exe` setup on your Windows laptop.

---

## Alternative: Build Locally on Your Windows Laptop

- **Windows Desktop App (`.exe`):** Install [Node.js](https://nodejs.org/), open the `desktop/` folder, and double-click **`build_windows_exe.bat`** (or **`run_desktop_app.bat`** to launch right away).
- **Android App (`.apk`):** Install Android Studio, open the `android/` folder, and double-click **`build_android_apk.bat`**, then click **Build -> Build APK(s)** in Android Studio.
- **Website:** Drag and drop the `web/` folder onto [Netlify Drop](https://app.netlify.com/drop) for an instant `https://` link.

---

## Turn On Real-Time Sync Across All 3 Devices (5 Minutes, Free)

1. Go to **console.firebase.google.com** -> **Create a project**.
2. Open **Build -> Firestore Database -> Create database** (choose Test mode to start).
3. Go to **Project Settings -> Your apps -> Add Web App (`</>`)** and copy the `firebaseConfig` JSON.
4. Open TransLogix on your **Website**, **Android phone**, and **Windows laptop**, click **Cloud Sync**, enter the same **Company Sync ID** (e.g. `my-transport-co`), paste the JSON, and click **Connect & Sync**.

Every freight entry, driver day-off, labour cost, and advance will now sync live across all devices.
