## 🌟 Product Catalog Mobile App Overview

This application is a feature-rich, responsive product catalog built using the modern stack of **Expo**, **React Native**, **TypeScript**, and **NativeWind**. It focuses on performance, excellent user experience, and reliable offline support.

### 🚀 Key Features

* **Product Grid**: Displays products using a responsive `FlatList` with a card-based layout.
* **Filtering & Search**: Includes **Category Filtering** via a modal, and **Real-time Search** across product titles.
* **Price Sorting**: Allows sorting products by price (low to high / high to low).
* **Favorites**: Users can mark products as favorites, persisted using `AsyncStorage`.
* **Data Management**: Features **Pull-to-Refresh** for data updates and robust **Offline Support** with cached data and a visual offline banner.

***

## 🛠️ Setup Instructions

### Prerequisites

* **Node.js**: Version 16 or higher.
* **Expo CLI**: Install globally using `npm install -g expo-cli`.

### Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Start Development Server**:
    ```bash
    npm start
    # OR use the tunnel mode if on a restrictive network or for physical device testing:
    # npx expo start --tunnel 
    ```

### Running the App

* **Mobile Devices**: Scan the displayed **QR code** using the **Expo Go app** (Android) or the **iPhone camera** (iOS).
* **Emulators/Simulators**: Use the following scripts:
    * `npm run android` - Run on an Android device/emulator.
    * `npm run ios` - Run on an iOS simulator.
    * `npm run web` - Run in a web browser.

***

## 🎯 Design Decisions

### Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **Expo** | Streamlined React Native development with built-in tools. |
| **React Native 0.81** | Core cross-platform mobile development framework. |
| **TypeScript** | Ensures type safety and improves developer experience. |
| **NativeWind** | Utility-first styling with Tailwind CSS for React Native. |
| **AsyncStorage** | Local persistence for favorites and offline caching. |

### Performance Optimizations

* **Memoization**: Utilizes `useMemo` for expensive operations like filtering and sorting to prevent unnecessary recalculations.
* **FlatList Optimization**: Leverages windowing and proper key extraction for efficient rendering of large product lists.
* **Caching**: Products are cached locally for **1 minute**, with an offline fallback mechanism.
* **Optimized Re-renders**: Strategic use of React hooks (`useCallback`, `useMemo`) to minimize component updates.

### Component Architecture

The application adopts a modular approach for maintainability:
* **Modular Components**: Features like `ProductCard`, `FilterModal`, `SearchHeader`, and `OfflineBanner` are separated.
* **Custom Hooks**: Includes `useProducts` (data fetching/state), `useNetwork` (connectivity), and `useFavorites` (persistence).
* **Type Safety**: Enforced using **TypeScript interfaces** for all data structures and component props.

***

## 🔧 Technical Implementation

### Data Flow

1.  **Initial Load**: Products are fetched from the **FakeStore API** on app startup.
2.  **Caching**: Fetched products are cached locally with a timestamp.
3.  **Persistence Load**: Favorites are loaded from `AsyncStorage`.
4.  **UI Updates**: Search, category filter, and sorting are applied to the data.
5.  **Favorites Update**: Changes to favorites are immediately persisted back to `AsyncStorage`.

### Filtering System

* **Combined Filters**: All filters and sorting mechanisms work together seamlessly.
* **Search**: Performs a case-insensitive title search.
* **Category**: A modal selector provides clear category options.
* **Sorting**: Supports ascending and descending price order.

### Offline & Caching Features

* **Smart Caching**: **1-minute cache duration** with automatic invalidation logic.
* **Offline Fallback**: Automatically displays cached data when offline, indicated by a clear **Offline Banner**.
* **Favorites Persistence**: User favorites are saved locally and retained across app sessions.
* **Network Detection**: Real-time monitoring of network connectivity via a custom hook.

***

## 🚀 Future Improvements

The following features are planned for future releases:

* **Enhanced Loading States**: Implement **Loading Skeletons** for a better user experience.
* **Advanced Filtering**: Add features like price range sliders and rating filters.
* **Optimization**: Implement lazy loading and progressive images for **Image Optimization**.
* **Theming**: Add a **Dark Mode** theme switching capability.
***
