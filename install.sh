#!/bin/bash
# LENGU Ecosystem Installation Script

echo "🚀 Installing LENGU Dependencies..."

# Backend
echo "📦 Installing Backend dependencies..."
cd backend-go && go mod tidy && cd ..

# Web
echo "📦 Installing Web dependencies..."
cd frontend-react-web && npm install && cd ..

# Mobile
echo "📦 Installing Mobile dependencies..."
cd mobile-react-native && npm install && cd ..

# Desktop
echo "📦 Installing Desktop dependencies..."
cd desktop-tauri && npm install && cd ..

# Native Go UI
echo "📦 Installing Native Native Go dependencies..."
cd native-go-fyne && go mod tidy && cd ..

echo "✅ All dependencies installed successfully!"
