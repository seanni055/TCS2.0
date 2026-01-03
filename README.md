# Rumah Penghulu - Virtual Tour (Project Cryo-Blazar)

This project is an interactive web application designed to provide a virtual tour of the "Rumah Penghulu," a traditional Malay house. Users can explore different rooms, learn about historical artifacts, and view them in 3D. The experience is enhanced with a QR code scanning feature to unlock new areas, creating an engaging and sequential journey.

## Features

- **Interactive Room Exploration**: Navigate through different rooms of the house, each with its own description and imagery.
- **QR Code Access Control**: Users must scan a specific QR code to unlock access to each room, ensuring a guided tour experience.
- **3D Model Viewer**: Inspect artifacts like the Ceremonial Kris in a fully interactive 3D view, with controls for rotation and zoom.
- **Persistent State**: The application remembers which rooms you have unlocked using the browser's `localStorage`.
- **Responsive Design**: The user interface is designed to be functional and visually appealing on both desktop and mobile devices.
- **Debugging Tools**: Includes a `/debug/files` endpoint to easily verify that 3D model assets are being served correctly by the backend.

## Technology Stack

- **Backend**:
  - **Node.js**: JavaScript runtime for the server.
  - **Express.js**: A minimal and flexible Node.js web application framework used to serve static files and handle routing.

- **Frontend**:
  - **HTML5**: Standard markup for creating the web pages.
  - **CSS3**: Custom styling for a modern and clean look, following the project's aesthetic.
  - **JavaScript (ES6+)**: Powers the client-side logic, including page initialization, state management, and interactivity.

- **Libraries & Tools**:
  - **[Google `<model-viewer>`](https://modelviewer.dev/)**: A web component for rendering 3D models in GLTF and GLB formats on the web.
  - **[html5-qrcode](https://github.com/mebjas/html5-qrcode)**: A library for implementing QR code scanning directly in the browser.

## Project Structure

```
cryo-blazar/
├── node_modules/
├── public/
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   ├── js/
│   │   └── main.js           # Core client-side JavaScript
│   ├── models/
│   │   ├── adamHead.gltf     # 3D model data
│   │   └── adamHead.bin      # 3D model binary
│   ├── index.html            # Landing page
│   ├── rooms.html            # Room selection grid
│   ├── room-detail.html      # Detailed view of a single room
│   ├── scanner.html          # Artifact scanner page
│   └── viewer.html           # 3D model viewer page
├── .gitignore
├── package.json
├── package-lock.json
└── server.js                 # Express server configuration
```

## Setup and Installation

To run this project locally, follow these steps:

1.  **Clone the Repository**:
    ```bash
    git clone <your-repository-url>
    ```

2.  **Navigate to the Project Directory**:
    ```bash
    cd cryo-blazar
    ```

3.  **Install Dependencies**:
    This project uses Express.js. Install it using npm.
    ```bash
    npm install
    ```

4.  **Start the Server**:
    ```bash
    node server.js
    ```

5.  **Access the Application**:
    Open your web browser and navigate to:
    [http://localhost:3000](http://localhost:3000)

## How to Use

- **Start the Tour**: From the main page, begin the tour to see the available rooms.
- **Unlock Rooms**: Initially, most rooms will be locked. Use the "Scan QR Code" button to open the scanner. You will need to scan a valid QR code (the code should contain the room's ID, e.g., `main-hall`, `kitchen`).
- **Explore**: Once a room is unlocked, you can click on it to view its details, description, and a list of artifacts.
- **View 3D Models**: From the artifact list, click on an item to launch the 3D viewer and interact with the model.

**Note**: The QR code scanning feature requires camera access. For security reasons, most browsers will only grant camera access to pages served over **HTTPS**. While it will work on `localhost`, if you deploy this project, you must use an HTTPS server (like Netlify, Vercel, or GitHub Pages) for the scanner to function.
