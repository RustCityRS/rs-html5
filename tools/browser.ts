interface ClientAssets {
    browserParameters?: BrowserParameters;
    workers: Record<string, string>;
    image: string;
}

interface Window {
    clientParametersLocal?: object;
    clientParametersObfuscated?: Record<string, string>;
}

// Each client supplies IDs from its own world, lobby, media and JS5 constructors.
interface BrowserParameters {
    codebase: number;
    stats: number;
    version: number;
    hosts: number[];
    path?: number;
    ports?: number[];
    legacyWorker?: string;
}

async function parameters(keys?: BrowserParameters) {
    const response = await fetch('jav_config.ws', { cache: 'no-store' });
    if (!response.ok) {
        throw new Error(`Unable to read jav_config.ws (HTTP ${response.status})`);
    }
    const params: Record<string, string> = { keyboardLayout: 'qwerty' };
    for (const line of (await response.text()).split(/\r?\n/)) {
        const match = /^param=(-?\d+)=(.*)$/.exec(line);
        if (match) {
            params[match[1]] = match[2];
        }
    }
    if (keys) {
        const port = location.port || (location.protocol === 'https:' ? '443' : '80');
        for (const id of keys.ports ?? []) {
            params[id] = port;
        }
        for (const id of keys.hosts) {
            params[id] = location.hostname;
        }
        if (keys.path !== undefined) {
            params[keys.path] = '/';
        }
        params[keys.version] ??= '';
        // The archived client requires a stats URL. A data URL consumes the
        // feature report locally instead of posting it to the historical host.
        params[keys.stats] = 'data:text/plain,';
        params[keys.codebase] = location.origin;
    }
    return params;
}

// Some clients construct their JS5 URLs with hardcoded ports. The
// wire keys vary. Only change the two local origins in the JS5 worker message,
// keeping the original world IDs, handshake buffer and transfer list.
function localOrigins<T>(message: T) {
    if (message === null || typeof message !== 'object' || !location.port || ArrayBuffer.isView(message)) {
        return message;
    }
    const secure = location.protocol === 'https:';
    const port = secure ? '443' : '80';
    const socket = secure ? 'wss://' : 'ws://';
    const http = location.protocol + '//';
    const endpoints: Record<string, string> = {};
    for (const [key, value] of Object.entries(message)) {
        if (value === socket + location.hostname + ':' + port) {
            endpoints[key] = socket + location.host;
        } else if (value === http + location.hostname + ':' + port) {
            endpoints[key] = location.origin;
        }
    }
    return Object.keys(endpoints).length ? { ...message, ...endpoints } : message;
}

async function launch(run: (this: Window, worker: typeof Worker) => void, assets: ClientAssets) {
    const loading = document.getElementById('loadingImage');
    try {
        if (loading && assets.image) {
            const image = new Image();
            image.alt = 'Loading RuneScape';
            image.src = assets.image;
            loading.replaceChildren(image);
        }
        const preview = window.clientParametersLocal === undefined && window.clientParametersObfuscated === undefined;
        if (preview) {
            window.clientParametersObfuscated = await parameters(assets.browserParameters);
        }
        const legacyWorker = preview ? assets.browserParameters?.legacyWorker : undefined;
        if (!window.Worker || (!legacyWorker && !Object.keys(assets.workers).length)) {
            run.call(window, window.Worker);
            return;
        }
        // Supply a local Worker constructor to the classic script only. Other
        // page scripts still use the browser's unmodified worker constructor.
        class ClientWorker extends Worker {
            private readonly localPorts: boolean;

            constructor(url: URL | string, options?: WorkerOptions) {
                const filename = new URL(url, document.baseURI).pathname.split('/').pop()!;
                const source = assets.workers[filename];
                if (source === undefined) {
                    super(url, options);
                } else {
                    const blob = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
                    try {
                        super(blob, { name: filename, ...options });
                    } finally {
                        URL.revokeObjectURL(blob);
                    }
                }
                this.localPorts = filename === legacyWorker;
            }

            override postMessage<T>(message: T, transfer?: Transferable[] | StructuredSerializeOptions) {
                const payload = this.localPorts ? localOrigins(message) : message;
                super.postMessage(payload, Array.isArray(transfer) ? { transfer } : transfer);
            }
        }
        run.call(window, ClientWorker);
    } catch (error) {
        if (loading) {
            loading.textContent = error instanceof Error ? error.message : String(error);
        }
        throw error;
    }
}
