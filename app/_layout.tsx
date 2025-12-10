// app/_layout.tsx
import { Stack } from "expo-router";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaProvider>
      {/* Expo Router stack — headerShown false to allow custom headers */}
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}