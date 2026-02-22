# YouTube Dash Redirect (Chrome Extension)

A minimal Chrome extension that adds a toolbar button.

When clicked:
1. It tries to convert the current tab URL to a `yout-ube.com` watch URL.
2. Conversion succeeds only for valid YouTube watch URLs (`youtube.com`/`www.youtube.com`, path `/watch`, with `v` query param).
3. If conversion is valid, it opens a new tab with the converted URL.

Example:
- Input: `https://www.youtube.com/watch?v=RnRWQKSk4ow`
- Output: `https://www.yout-ube.com/watch?v=RnRWQKSk4ow`

## Project tree

```
.
├── .vscode/
│   ├── extensions.json
│   ├── launch.json
│   └── settings.json
├── .gitignore
├── manifest.json
├── README.md
└── src/
    └── background.js
```

## Load in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder: `yout-ube`.

## Behavior details

- Valid URLs include:
  - `https://www.youtube.com/watch?v=...`
  - `https://youtube.com/watch?v=...`
- No automatic action is performed on URL change.
- The extension runs only when you click the toolbar button.
- Invalid URLs are ignored on click (no tab opens).
