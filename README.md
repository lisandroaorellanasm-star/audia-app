# AudiA - Voice AI Prototyping

A high-fidelity prototype of the AudiA Voice AI mobile application, featuring a "Neon Dark" aesthetic and a 3-step onboarding flow.

## 🚀 Features

*   **Mobile-First Design**: Optimized for mobile viewports.
*   **Stitch Integration**: Visuals generated and refined using the Stitch MCP.
*   **3-Step Flow**:
    1.  Plan Selection
    2.  Voice Calibration
    3.  Secure Checkout

## 🛠️ Setup & Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/audia-app.git
    cd audia-app
    ```

2.  **MCP Configuration (Optional)**:
    This project is designed to work with the **Stitch MCP Server**.
    *   Copy `config.example.json` to `config.json`.
    *   Add your Stitch API Key to `config.json`.
    *   *Note: `config.json` is git-ignored to protect your keys.*

3.  Run locally:
    ```bash
    python -m http.server 8000
    # or
    npx serve
    ```

## 📦 Deployment

### Vercel
1.  Push this repository to GitHub.
2.  Import project into Vercel.
3.  Deploy! (No build settings required for this static app).

### GitHub Pages
1.  Go to Settings > Pages.
2.  Select `main` branch as source.

## 🤖 MCP Servers
This project utilizes the following MCP configuration structure for local development:

```json
{
  "stitch": {
    "serverUrl": "https://stitch.googleapis.com/mcp",
    "headers": {
      "X-Goog-Api-Key": "..."
    }
  }
}
```
