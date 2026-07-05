(function () {
    "use strict";

    function createLogger(options = {}) {
        const relayUrl = options.relayUrl ?? "http://127.0.0.1:17890/log";
        const scriptName = options.scriptName ?? GM_info?.script?.name ?? "unknown-userscript";
        const scriptVersion = options.scriptVersion ?? GM_info?.script?.version ?? "unknown";

        function send(level, message, context = {}) {
            GM_xmlhttpRequest({
                method: "POST",
                url: relayUrl,
                headers: {
                    "Content-Type": "application/json",
                },
                data: JSON.stringify({
                    level,
                    message,
                    context,
                    page: location.href,
                    script: scriptName,
                    script_version: scriptVersion,
                }),
                onerror: error => {
                    console.warn("Failed to send log to relay:", error);
                },
            });
        }

        return {
            debug: (message, context = {}) => send("debug", message, context),
            info: (message, context = {}) => send("info", message, context),
            notice: (message, context = {}) => send("notice", message, context),
            warning: (message, context = {}) => send("warning", message, context),
            error: (message, context = {}) => send("error", message, context),
            critical: (message, context = {}) => send("critical", message, context),
        };
    }

    window.VMLogger = {
        create: createLogger,
    };
})();