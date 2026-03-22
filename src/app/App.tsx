import { RouterProvider } from "react-router";
import { router } from "./routes";
import "./globals.css";
import { useEffect } from "react";
import faviconSrc from "../assets/b86ffb034ff2fe302284558d49ad61ebc4c1363d.png";

export default function App() {
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconSrc;
  }, []);

  return <RouterProvider router={router} />;
}