#!/bin/bash
# LENGU Ecosystem Run Script

MODULE=$1

case $MODULE in
  "backend")
    echo "Starting Go Backend..."
    cd backend-go && go run cmd/main.go
    ;;
  "web")
    echo "Starting React Web Frontend..."
    cd frontend-react-web && npm run dev
    ;;
  "mobile")
    echo "Starting Expo Mobile App..."
    cd mobile-react-native && npm start
    ;;
  "desktop")
    echo "Starting Tauri Desktop App..."
    cd desktop-tauri && npm run tauri dev
    ;;
  "native")
    echo "Starting Fyne Native UI..."
    cd native-go-fyne && go run main.go
    ;;
  *)
    echo "Usage: ./run.sh [backend|web|mobile|desktop|native]"
    exit 1
    ;;
esac
