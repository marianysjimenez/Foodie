# 🍽️ Foodiee - React Native App

A modern React Native mobile application built with Expo and TypeScript, designed for food enthusiasts to discover and manage their favorite culinary experiences.

## 🚀 Features

- **Cross-platform compatibility**: Works on iOS and Android
- **Expo Go ready**: 100% compatible with Expo Go for easy testing
- **TypeScript**: Full type safety and better development experience
- **Navigation**: Smooth navigation with React Navigation
- **Data persistence**: Local storage with AsyncStorage
- **Modern UI**: Clean and intuitive user interface

## 📱 Screens

- **Home Screen**: Welcome screen with navigation to other sections
- **Profile Screen**: User profile management with editable information
- **Favorites Screen**: Manage favorite restaurants, recipes, and cuisines
- **Settings Screen**: App configuration and preferences

## 🛠️ Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe JavaScript
- **React Navigation**: Navigation library
- **AsyncStorage**: Local data persistence
- **Expo Status Bar**: Status bar management

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app on your mobile device

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd foodiee
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Fix dependency versions (important for Expo compatibility)**
   ```bash
   npx expo install --fix
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

5. **Run on device/simulator**
   - Install Expo Go on your mobile device
   - Scan the QR code displayed in the terminal
   - For iOS Simulator: Press `i`
   - For Android Emulator: Press `a`

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start the Expo development server |
| `npm run android` | Run on Android device/emulator |
| `npm run ios` | Run on iOS device/simulator |
| `npm run clean` | Start Expo with cleared cache |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run web` | Run in web browser |

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. Dependency Version Conflicts
```bash
# Fix dependency versions for Expo compatibility
npx expo install --fix
```

#### 2. Cache Issues
```bash
# Clear Expo cache
npx expo start --clear
# or
npm run clean
```

#### 3. Metro Bundler Issues
```bash
# Reset Metro cache
npx expo start --reset-cache
```

#### 4. TypeScript Errors
```bash
# Check for TypeScript errors
npm run typecheck
```

#### 5. App Won't Load in Expo Go
- Ensure you're using the latest version of Expo Go
- Check that your device and development server are on the same network
- Try restarting the Expo development server
- Clear Expo Go cache in the app settings

### Expo Doctor

Run Expo's built-in diagnostics tool to check for common issues:

```bash
npx expo doctor
```

This will check for:
- Correct Node.js version
- Proper Expo CLI installation
- Compatible dependency versions
- Development environment setup

## 📁 Project Structure

```
foodiee/
├── src/
│   ├── screens/          # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── FavoritesScreen.tsx
│   ├── components/       # Reusable components
│   │   └── LoadingSpinner.tsx
│   ├── navigation/       # Navigation configuration
│   ├── hooks/           # Custom React hooks
│   │   └── useAppState.ts
│   ├── services/        # Business logic and APIs
│   │   └── StorageService.ts
│   └── assets/          # Images, fonts, etc.
├── App.tsx              # Main app component
├── app.json             # Expo configuration
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── babel.config.js      # Babel configuration
└── .cursorrules         # Project development rules
```

## ✅ Expo Go Compatibility Checklist

- [x] Uses only Expo-compatible libraries
- [x] No native modules that require custom development builds
- [x] All dependencies are compatible with Expo SDK
- [x] No `expo prebuild` required
- [x] Works with `npx expo start`
- [x] Can be opened directly in Expo Go app
- [x] No custom native code modifications

## 🔒 Data Storage

The app uses AsyncStorage for local data persistence:

- **User Profile**: Name, email, bio, favorite cuisine
- **Favorites**: Saved restaurants, recipes, and cuisines
- **Settings**: App preferences and configuration
- **User Preferences**: Notifications, dark mode, etc.

All data is stored locally on the device and can be cleared through the Settings screen.

## 🎨 Styling

The app uses React Native StyleSheet for styling with:
- Consistent color scheme (Foodiee red: #FF6B6B)
- Responsive design principles
- Clean and modern UI components
- Proper spacing and typography

## 🧪 Testing

Currently, the app includes:
- TypeScript type checking
- ESLint for code quality
- Basic error handling and user feedback

Additional testing can be added as needed for specific features.

## 📱 Supported Platforms

- **iOS**: 11.0 and above
- **Android**: API level 21 (Android 5.0) and above
- **Web**: Modern browsers (limited functionality)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Run `npx expo doctor` for diagnostics
3. Check the [Expo documentation](https://docs.expo.dev/)
4. Create an issue in the repository

---

**Happy coding! 🍽️✨**
