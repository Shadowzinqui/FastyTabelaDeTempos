import { ThemeProvider } from "@emotion/react";
import React from "react";
import { theme } from "./theme";

export const CustomTheme: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};
