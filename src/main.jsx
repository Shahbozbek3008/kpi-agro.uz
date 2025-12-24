import "@mantine/core/styles.css";
import '@mantine/dates/styles.css';
import "@mantine/notifications/styles.css";
import React, { StrictMode, Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { MantineProvider, createTheme } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./config/react-query.js";
import { Notifications } from "@mantine/notifications";

const theme = createTheme({
  /** Your theme override here */
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Suspense
      fallback={
        null
        // <WrapLoader>
        //   <Loader variant="bars" />
        // </WrapLoader>
      }
    >
      <QueryClientProvider client={queryClient}>
        <MantineProvider theme={theme}>
          <Notifications position="top-right" />
          <App />
        </MantineProvider>
      </QueryClientProvider>
    </Suspense>
  </StrictMode>
);
