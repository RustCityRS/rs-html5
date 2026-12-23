/** Read Shrine's numeric parameters when the host hasn't already supplied a launch configuration. */
export async function loadClientConfig(): Promise<void> {
    if (window.clientParametersLocal !== undefined || window.clientParametersObfuscated !== undefined) {
        return;
    }
    const response = await fetch('jav_config.ws');
    if (!response.ok) {
        throw new Error('Could not load the world configuration.');
    }

    const params: Record<string, string> = { keyboardLayout: 'qwerty' };
    for (const line of (await response.text()).split(/\r?\n/)) {
        const match = /^param=(\d+)=(.*)$/.exec(line);
        if (match) {
            params[match[1]] = match[2];
        }
    }
    // Shrine serves JS5 and relays lobby logins on the world's origin.
    const port = location.port || (location.protocol === 'https:' ? '443' : '80');
    params[39] = location.origin;
    for (const id of [7, 18, 35, 50]) {
        params[id] = location.hostname;
    }
    for (const id of [1, 9, 11, 23, 38, 45, 47, 49]) {
        params[id] = port;
    }
    window.clientParametersObfuscated = params;
}
