const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let currentTV = null;

const commands = {
  UP: 19,
  DOWN: 20,
  LEFT: 21,
  RIGHT: 22,
  OK: 23,

  HOME: 3,
  BACK: 4,

  VOLUP: 24,
  VOLDOWN: 25,
  MUTE: 164
};

app.post("/connect", (req, res) => {

  console.log("CONNECT BODY:", req.body);

  const { deviceId } = req.body;

  currentTV = deviceId;

  console.log("CURRENT TV:", currentTV);

  res.json({
    success: true,
    currentTV
  });
});

app.post("/command", (req, res) => {
  const { command } = req.body;

  const keycode = commands[command];

  if (!keycode) {
    return res.status(400).json({
      success: false,
      message: "Unknown command"
    });
  }

  if (!currentTV) {
    return res.status(400).json({
      success: false,
      message: "No TV selected"
    });
  }

  exec(
    `/usr/bin/adb -s ${currentTV} shell input keyevent ${keycode}`,
    (error, stdout, stderr) => {
      console.log("COMMAND:", command);
      console.log("KEYCODE:", keycode);

      if (error) {
        console.error("ADB ERROR:", error);

        return res.status(500).json({
          success: false,
          error: error.message
        });
      }

      res.json({
        success: true,
        command
      });
    }
  );
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/scan", (req, res) => {

  exec("adb devices", (error, stdout, stderr) => {

    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }

    const lines = stdout.split("\n");

    const devices = lines
    .slice(1)
    .filter(line => line.includes("device"))
    .map(line => {
      const parts = line.trim().split(/\s+/);

      return {
        id: parts[0],
        status: parts[1]
      };
    });

    res.json({
      success: true,
      devices
    });

  });

});
