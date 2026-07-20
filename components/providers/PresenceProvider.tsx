"use client";

import { useEffect } from "react";
import { GetPresenceConnection }
from "@/services/presence";

export default function PresenceProvider() {

  useEffect(() => {
    const connection = GetPresenceConnection();

    async function connectPresence() {

      try {

        if (connection.state !== "Connected") {
          await connection.start();
        }

        if (connection.state === "Connected") {
          await connection.invoke(
            "UpdatePresence",
            "InLauncher"
          );
        }

      } catch (err) {

        console.error(
          "Presence connection failed:",
          err
        );

      }

    }

    connectPresence();

    return () => {
      connection.stop();
    };

  }, []);

  return null;
}