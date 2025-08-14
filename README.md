# Chrome Extension To-Do App

This project is a Chrome extension that provides a to-do list feature with a calendar and timer functionality, as well as a note-taking feature that saves notes to local storage by domain.

## Features

- **To-Do List**: Manage tasks by adding, deleting, and marking them as complete.
- **Calendar**: Select deadlines for tasks using a calendar interface.
- **Timer**: Set timers for specific tasks and countdown.
- **Notes**: Write and manage notes, which are saved to local storage based on the current domain.

## Project Structure

```
chrome-vello-todo-app
├── public
│   ├── manifest.json
│   └── index.html
├── src
│   ├── background
│   │   └── index.ts
│   ├── content
│   │   └── index.ts
│   ├── popup
│   │   ├── App.tsx
│   │   ├── components
│   │   │   ├── TodoList.tsx
│   │   │   ├── Calendar.tsx
│   │   │   ├── Timer.tsx
│   │   │   └── Notes.tsx
│   │   └── styles
│   │       └── popup.css
│   ├── utils
│   │   └── storage.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd chrome-vello-todo-app
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

1. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `chrome-vello-todo-app/public` directory.
2. Click on the extension icon to open the popup and start managing your tasks and notes.

## License

This project is licensed under the MIT License.