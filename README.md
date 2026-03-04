# LENGU Ecosystem 🚀

A multi-platform note-taking ecosystem built with Go, React, Tauri, and Expo.

## Project Structure

- `backend-go/`: REST API service with in-memory storage.
- `frontend-react-web/`: Premium React + Vite web dashboard.
- `mobile-react-native/`: Expo-powered cross-platform mobile app.
- `desktop-tauri/`: Native desktop shell for the web frontend.
- `native-go-fyne/`: Minimalist native Go UI.
- `shared/`: Shared i18n JSON resources.

## Quick Start

1. **Install Dependencies**:
   ```bash
   ./scripts/install.sh
   ```
2. **Run Backend**:
   ```bash
   ./scripts/run.sh backend
   ```
3. **Run Frontends**:
   - Web: `./scripts/run.sh web`
   - Mobile: `./scripts/run.sh mobile`
   - Desktop: `./scripts/run.sh desktop`
   - Native: `./scripts/run.sh native`

## Features

- ✨ Multi-platform: Web, iOS, Android, macOS, Windows, Linux.
- 🌐 i18n Support: EN, ES, FR, AR, ZH.
- 🛡️ Modern UI: Glassmorphism, animations, and dark mode.
- ⚡ High Performance: Clean Go backend and native UI options.
