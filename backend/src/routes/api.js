import express from "express";
import os from "os";

const router = express.Router();

router.get("/", (req, res) => {
  const serverId = os.hostname();
  res.json({
    meta: {
      success: true,
      message: "API is working",
      serverId: serverId,
    },
    routes: {
      home: "/api",
      status: "/api/status",
    },
  });
});

router.get("/status", (req, res) => {
  const serverId = os.hostname();
  res.json({
    meta: {
      success: true,
      message: "Status endpoint",
      serverId: serverId,
    },
    status: {
      uptime: process.uptime(),
      timestamp: Date.now(),
    },
  });
});

export default router;
