# Mark

A simple work logger. No editor, no friction - just a timestamp and a line.

Mark appends entries to a `WORKLOG.md` file in your home directory.

## Installation
```bash
git clone https://github.com/pagecoy/mark.git
cd mark
npm install
npm run build
chmod +x dist/index.js
npm link
```

## Usage

### Log an entry
```bash
mark "what you did"
# or
mark add "what you did"
```

### Show today's entries
```bash
mark today
```

### Show this week's entries
```bash
mark week
```

### Show path to your WORKLOG.md
```bash
mark file
```

## License
MIT