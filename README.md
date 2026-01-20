# Raw Github (GitHub Raw Link Converter)

A minimal, modern web tool designed to instantly convert GitHub file URLs (blob) into their direct `raw.githubusercontent.com` counterparts without quality loss.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)

## 🚀 Features

*   **Instant Conversion**: Transforms `github.com` blob URLs to `raw.githubusercontent.com` links immediately.
*   **Modern Terminal UI**: A sleek, dark-mode aesthetic inspired by modern terminal emulators (Hyper, Warp), featuring glassmorphism and crisp typography.
*   **Live Previews**:
    *   **Images**: Renders a preview of the converted raw image.
    *   **Code**: Fetches and displays a syntax-highlighted snippet of source code files.
*   **Smart Validation**: Provides instant feedback for invalid GitHub URLs.
*   **Clipboard Integration**: One-click copy functionality with visual confirmation.
*   **Client-Side Logic**: No external conversion APIs used; logic runs entirely in the browser.

## 🛠️ Usage

1.  **Paste** a GitHub file URL into the terminal prompt.
    *   *Example*: `https://github.com/username/repo/blob/main/image.png`
2.  Click **Execute** or press `Enter`.
3.  **Copy** the generated raw link or view the file preview directly in the app.

## ⚙️ Conversion Rules

The tool applies the following transformation rules:

1.  **Domain**: Replaces `github.com` with `raw.githubusercontent.com`.
2.  **Path**: Removes the `/blob/` segment from the URL path.
3.  **Query Params**: Strips unnecessary query strings (e.g., `?raw=true`).
4.  **Encoding**: Preserves URL-encoded characters (like `%20` for spaces).

## 💻 Tech Stack

*   **Framework**: React 19
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **Font**: JetBrains Mono

## 📦 Local Development

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm start
    ```

## 📄 License

This project is open source and available under the MIT License.