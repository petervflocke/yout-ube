# YouTube Dash Redirect (Chrome Extension)

A minimal Chrome extension that adds a toolbar button.

When clicked:
1. It checks whether the current tab URL is a valid YouTube watch URL (must contain `youtube` host and `/watch`).
2. If valid, it opens a new tab using the same URL but with `yout-ube.com` as the host.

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
    ├── background.js
    └── url.js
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
- Invalid URLs are ignored (no tab opens).
