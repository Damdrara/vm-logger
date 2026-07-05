declare const GM_info: {
    script: {
        name: string;
        version: string;
    };
};

declare function GM_xmlhttpRequest(details: {
    method: string;
    url: string;
    headers?: Record<string, string>;
    data?: string;
    onload?: (response: any) => void;
    onerror?: (error: any) => void;
}): void;