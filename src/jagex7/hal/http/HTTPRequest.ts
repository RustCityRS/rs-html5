// 822 obf: bootstrap.wl.c
// 822 obf: bootstrap.wl
export class HTTPRequest {
    // 822 obf: bootstrap.wl.d
    static readonly #method_4295 = (arg0: string, arg1?: string, arg2?: number, arg3?: XMLHttpRequestResponseType) => {
        let var1 = false;
        let var2: ((arg0: XMLHttpRequest) => unknown) | undefined = undefined;
        let var3: number;
        const var4 = new XMLHttpRequest();
        if (arg2 !== undefined && arg2 > 0) {
            var3 = setTimeout(HTTPRequest.#method_4297, arg2, var4);
        }
        if (arg3 !== undefined) {
            var4.responseType = arg3;
        }
        var4.onreadystatechange = function onreadystatechange(): void {
            if (this.readyState === HTTPRequest.field_960) {
                var1 = true;
                if (var3 !== undefined) {
                    clearTimeout(var3);
                }
                if (var2 !== undefined) {
                    var2(var4);
                }
            }
        };
        if (arg1 !== undefined) {
            var4.open('POST', arg0, true);
            var4.send(arg1);
        } else {
            var4.open('GET', arg0, true);
            var4.send();
        }
        return (arg0: unknown): void => {
            var2 = arg0 as ((arg0: XMLHttpRequest) => unknown) | undefined;
            if (var1 === true) {
                var2!(var4);
            }
        };
    };

    private constructor() {}

    // 822 obf: bootstrap.wl._xbo
    static readonly field_956: number = 0;

    // 822 obf: bootstrap.wl._xbq
    static readonly field_957: number = 1;

    // 822 obf: bootstrap.wl._xbr
    static readonly field_958: number = 2;

    // 822 obf: bootstrap.wl._pev
    static readonly field_959: number = 3;

    // 822 obf: bootstrap.wl._xbt
    static readonly field_960: number = 4;

    // 822 obf: bootstrap.wl.get
    static get(arg0: string, arg1?: unknown[], arg2?: boolean, arg3?: number, arg4?: XMLHttpRequestResponseType): (arg0: unknown) => void {
        let var1 = arg0;
        let var2: string | undefined;
        if (arg2) {
            var2 = HTTPRequest.#method_4296(arg1);
        } else {
            let var3 = var1.indexOf('?') !== -1;
            if (arg1 !== undefined && arg1 !== null) {
                var1 += (var3 ? '&' : '?') + HTTPRequest.#method_4296(arg1);
                var3 = false;
            }
            var1 += (var3 ? '&' : '?') + 'antiCachingTimestamp=' + Date.now();
        }
        return HTTPRequest.#method_4295(var1, var2, arg3, arg4);
    }

    // 822 obf: bootstrap.wl.a
    static #method_4296(arg0?: unknown[]): string {
        let var1 = '';
        let var2 = true;
        if (arg0 !== undefined && arg0 !== null) {
            for (const var3 in arg0) {
                var1 += (var2 ? '' : '&') + encodeURIComponent(var3) + '=' + encodeURIComponent(arg0[var3] as string | number | boolean);
                var2 = false;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.wl.b
    static #method_4297(arg0: { abort: () => void }): void {
        arg0.abort();
    }
}
