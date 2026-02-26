# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview

This is **Sider Helper** (Page AI Assistant), a Chrome Extension (Manifest V3) built with vanilla JavaScript. There is no build step, no bundler, and zero npm dependencies.

### Running the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select the `/workspace` directory (contains `manifest.json`)
4. Navigate to any webpage and click the extension icon or the blue toggle button on the right side to open the AI sidebar

### Key Gotchas

- **No build/lint/test commands**: The `package.json` has zero dependencies and no meaningful scripts. There is no linter, test framework, or build tool configured.
- **AI backend required for chat**: The default AI backend is Ollama (`http://localhost:11434`, model `deepseek-r1`). Without it, sending messages will return connection errors. The extension UI (sidebar, settings, theme toggle) still functions without an AI backend.
- **Extension reloading**: After code changes, go to `chrome://extensions/` and click the refresh icon on the extension card, then reload the target webpage.
- **Content Security Policy**: The extension's CSP allows connections to `localhost:11434` for Ollama. If using a different AI backend, update `manifest.json` accordingly.
- **No hot reload**: Changes to extension files require manual reload of both the extension and the webpage.
