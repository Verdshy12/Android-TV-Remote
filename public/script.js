async function scanTVs() {

  const devicesDiv = document.getElementById("devices");

  devicesDiv.innerHTML = "Scanning...";

  try {

    const response = await fetch("/scan");

    const data = await response.json();

    if (!data.devices.length) {

      devicesDiv.innerHTML =
      "<p>No Android TVs found</p>";

    return;
    }

    devicesDiv.innerHTML = "";

    data.devices.forEach(device => {

      const button =
      document.createElement("button");

      button.innerText = device.id;

      button.onclick = () => connectTV(device.id);

      devicesDiv.appendChild(button);

    });

  } catch (error) {

    devicesDiv.innerHTML =
    "<p>Scan failed</p>";

  }

}

async function connectTV(deviceId) {

  const response = await fetch("/connect", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      deviceId
    })
  });

  const data = await response.json();

  if (data.success) {

    document.getElementById("welcome")
    .style.display = "none";

    document.getElementById("remote")
    .style.display = "block";

    document.getElementById("status")
    .innerText = `Connected: ${deviceId}`;
  }
}

async function sendCommand(command) {

  const status = document.getElementById("status");

  try {

    const response = await fetch("/command", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        command
      })
    });

    const data = await response.json();

    if (data.success) {
      status.innerText = `Sent: ${command}`;
    } else {
      status.innerText = "Failed";
    }

  } catch (error) {
    status.innerText = "Connection Error";
  }
}
