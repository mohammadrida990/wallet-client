import React from "react";
import { Redirect, Stack } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import type { LinkProps } from "expo-router";

const Layout = () => {
  const { isSignedIn, isLoaded } = useUser();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href={"/sign-in" as LinkProps["href"]} />;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
};

export default Layout;
