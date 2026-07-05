# VM Logger

A lightweight logging library for Violentmonkey/Tampermonkey userscripts.

Logs are sent to a local HTTP relay, which forwards them to a central ELK stack for storage and analysis.

## Features

- Familiar PSR-3-inspired API (`logger.info()`, `logger.warning()`, ...)
- Structured logging with arbitrary context data
- Automatic inclusion of:
    - script name
    - script version
    - current page URL
- Compatible with Violentmonkey and Tampermonkey
- No runtime dependencies

## Installation

Reference the library from your userscript:

```javascript
// @grant        GM_xmlhttpRequest
// @connect      127.0.0.1
// @require      https://cdn.jsdelivr.net/gh/damdrara/vm-logger@main/dist/logger.js
```

Create a logger:

```javascript
const logger = VMLogger.create();
```

Or customize it:

```javascript
const logger = VMLogger.create({
    relayUrl: "http://127.0.0.1:17890/log",
    scriptName: "My Script",
});
```

## Usage

```javascript
logger.debug("Polling started");

logger.info("Adventure started");

logger.warning("Button not found", {
    selector: "button.nav-item",
});

logger.error("Failed to parse response", {
    response,
});
```

## Logged event format

Each call produces a JSON document similar to:

```json
{
  "level": "info",
  "message": "Adventure started",
  "context": {
    "cooldown": 300
  },
  "page": "https://www.twitch.tv/example",
  "script": "Twitch Helper",
  "script_version": "1.2.0"
}
```

Infrastructure-specific fields (project, environment, host, log source, etc.) are added by the log relay before forwarding the event to Logstash.

## Requirements

- Violentmonkey or Tampermonkey
- `GM_info`
- `GM_xmlhttpRequest`
- A compatible HTTP log relay