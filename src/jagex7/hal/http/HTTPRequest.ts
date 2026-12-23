// 858 bootstrap.cce (module 282)
type RequestParameters = Record<string, string | number | boolean | null | undefined>;
type ResponseCallback = (request: XMLHttpRequest) => void;

export class HTTPRequest {
    static readonly member3517: number = 0;
    static readonly member3518: number = 1;
    static readonly member3519: number = 2;
    static readonly LOADING: number = 3;
    static readonly member3521: number = 4;

    static get(
        url: string,
        parameters?: RequestParameters | null,
        post?: boolean,
        timeout?: number,
        responseType?: XMLHttpRequestResponseType
    ) {
        let body: string | undefined;
        if (post) {
            body = encode(parameters);
        } else {
            let hasQuery = url.indexOf('?') !== -1;
            if (parameters !== undefined && parameters !== null) {
                url += (hasQuery ? '&' : '?') + encode(parameters);
                hasQuery = false;
            }
            url += (hasQuery ? '&' : '?') + 'antiCachingTimestamp=' + Date.now();
        }
        return send(url, body, timeout, responseType);
    }
}

function send(url: string, body?: string, timeout?: number, responseType?: XMLHttpRequestResponseType) {
    const request = new XMLHttpRequest();
    let complete = false;
    let callback: ResponseCallback | undefined;
    let timer: number | undefined;
    if (timeout !== undefined && timeout > 0) {
        timer = setTimeout(() => request.abort(), timeout);
    }
    if (responseType !== undefined) {
        request.responseType = responseType;
    }
    function onReadyStateChange(this: XMLHttpRequest): void {
        if (this.readyState !== HTTPRequest.member3521) {
            return;
        }
        complete = true;
        if (timer !== undefined) {
            clearTimeout(timer);
        }
        if (callback !== undefined) {
            callback(request);
        }
    }
    request.onreadystatechange = onReadyStateChange;
    if (body !== undefined) {
        request.open('POST', url, true);
        request.send(body);
    } else {
        request.open('GET', url, true);
        request.send();
    }
    return (onResponse: ResponseCallback) => {
        callback = onResponse;
        if (complete) {
            callback(request);
        }
    };
}

function encode(parameters?: RequestParameters | null): string {
    let result = '';
    let first = true;
    if (parameters !== undefined && parameters !== null) {
        for (const key in parameters) {
            result += (first ? '' : '&') + encodeURIComponent(key) + '=' + encodeURIComponent(parameters[key]);
            first = false;
        }
    }
    return result;
}
