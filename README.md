# Spotify App

A React Native project built with Expo Router and NativeWind, designed to create a Spotify-like music streaming experience.

## 🚀 Getting Started

This project uses:

- **React Native** with Expo
- **Expo Router** for file-based navigation
- **NativeWind** for styling (Tailwind-in-JS)
- **TypeScript** for type safety

## 📦 Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## 🏗️ Project Structure

```
spotify-app/
├── app/                    # Expo Router file-based navigation
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Home screen
├── components/             # Reusable UI components
│   └── Button.tsx         # Custom button component
├── screens/               # Page components (if needed)
├── services/              # API clients and data access
├── hooks/                 # Custom React hooks
│   └── useAuth.ts         # Authentication hook
├── utils/                 # Helper functions and constants
│   └── constants.ts       # App constants
├── assets/                # Images, fonts, etc.
└── babel.config.js        # Babel configuration
```

## 🎨 Features

- **Modern UI**: Spotify-inspired design with dark theme
- **File-based Routing**: Using Expo Router for navigation
- **TypeScript**: Full type safety throughout the app
- **NativeWind**: Tailwind CSS for React Native
- **Responsive Design**: Works on iOS, Android, and Web

## 🛠️ Development

### Adding New Screens

Create new files in the `app/` directory:

- `app/profile.tsx` → `/profile` route
- `app/settings.tsx` → `/settings` route
- `app/playlist/[id].tsx` → `/playlist/123` route

### Adding Components

Create reusable components in the `components/` directory and import them where needed.

### Styling

Use NativeWind classes directly on components:

```tsx
<View className="flex-1 bg-black p-4">
  <Text className="text-white text-lg font-bold">Hello World</Text>
</View>
```

## 📱 Screenshots

The app includes:

- Home screen with Spotify-like interface
- Made For You playlists
- Recently played tracks
- Bottom navigation

## 🔧 Configuration

- **Expo Router**: Configured in `app.json`
- **NativeWind**: Configured in `tailwind.config.js`
- **TypeScript**: Configured in `tsconfig.json`

## 📄 License

This project is for educational purposes.
