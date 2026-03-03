# Flight Booking System - Integrated Version

Welcome to the fully integrated Flight Booking System! This version combines the **React Frontend** and the **Java Backend** into a single, seamless application.

## 🚀 How to Run (The Single Command)

You can now start both the frontend and the backend logic with **one single command** from the root directory:

1.  **Open a Terminal** in the root folder (the folder containing this README).
2.  **Install the startup tool** (only needed once):
    ```powershell
    npm install
    ```
3.  **Launch everything**:
    ```powershell
    npm run dev
    ```

**What happens next?**
-   The **Java Backend** will start on [http://localhost:8080](http://localhost:8080) (handling the data logic).
-   The **React Frontend** will start on [http://localhost:5173](http://localhost:5173).
-   The UI will automatically fetch real-time flight data from the Java logic!

---

## 🏗️ Project Structure
-   `/frontend`: React/Vite source code for the UI and animations.
-   `/backend`: Java logic and mini HTTP server.
-   `package.json`: Manages the unified startup process.
