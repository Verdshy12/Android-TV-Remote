# Android TV Remote Control

A web-based Android TV remote built with Node.js, Express, HTML, CSS, JavaScript, and Android Debug Bridge (ADB).

The project allows users to discover Android TVs on the local network, connect to a selected device, and control it through a browser-based remote interface.
## Screenshots

### 1. TV Discovery Screen
![TV Discovery](screenshots/landing_page.png)

### 2. Remote Control Interface
![Remote Control](screenshots/remote.png)

## Features

### Current Features

* Android TV discovery on the local network
* Dynamic TV selection
* Browser-based remote control
* Navigation controls

  * Up
  * Down
  * Left
  * Right
  * OK
* System controls

  * Home
  * Back
* Audio controls


Project Architecture

Current implementation:

Browser
→ Express Server
→ ADB
→ Android TV

When a user presses a button on the web interface, the server executes the corresponding ADB command which is then sent to the connected Android TV.

How It Works
1. Android TV Preparation

Enable:

Developer Options
Wireless Debugging

Pair the TV with the PC using ADB.

2. Device Discovery

The backend scans available Android devices using:

adb devices

Detected devices are displayed in the browser.

3. Device Selection

Users select a discovered TV from the list.

The selected TV becomes the active target for remote commands.

4. Command Execution

The server maps remote buttons to Android key events.

Example:

HOME → KeyEvent 3
BACK → KeyEvent 4
VOLUP → KeyEvent 24
VOLDOWN → KeyEvent 25

Commands are executed using:

adb shell input keyevent

Tech Stack

Frontend

HTML5
CSS3
JavaScript

Backend

Node.js
Express.js

Device Communication

Android Debug Bridge (ADB)

Project Structure

androidtv/

├── public/

│ ├── index.html

│ ├── style.css

│ └── script.js

│

├── server.js

├── package.json

└── README.md

Setup
Install Dependencies

npm install

Start Server

node server.js

Open Application

http://localhost:3000

Challenges Solved

During development the following challenges were addressed:

Installing Android Platform Tools
Pairing Android TV through Wireless Debugging
Resolving offline ADB devices
Dynamic device discovery
Eliminating hardcoded TV configuration
Building a browser-based remote interface
Handling CORS and Express routing issues
Connecting frontend actions to ADB commands

With time I will be removing the dependency on ADB and enable cloud deployment, easier pairing, and support for non-technical users.

#SAINT
