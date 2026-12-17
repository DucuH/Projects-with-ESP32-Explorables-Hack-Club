# Projects-with-ESP32-Explorables-Hack-Club

ESP32 Field Guide is an interactive, beginner-friendly website for anyone curious about making things with an ESP32. 
It features 28 hands-on project guides—from LED builds and sensor dashboards to Wi-Fi controls and small motor projects. Each guide includes a parts list, pin-by-pin wiring instructions, safety notes, setup steps, and starter code, so makers can go from idea to working prototype with confidence.

The site makes it easy to find a project with searchable categories and presents ESP32 basics in a clean, visual format. Built with React and TypeScript for the Hack Club Explorables challenge, it’s designed to make electronics feel approachable, creative, and fun. Copilot helped me put the code on GitHub.

## Deploying to GitHub Pages

The Vite `base` path is set to `/Projects-with-ESP32-Explorables-Hack-Club/`. A GitHub Actions workflow builds the site and deploys the `dist` folder whenever changes are pushed to `main`.

In the repository settings, open **Settings → Pages** and set the publishing source to **GitHub Actions**. After the workflow completes, the site is available at:

https://ducuh.github.io/Projects-with-ESP32-Explorables-Hack-Club/
