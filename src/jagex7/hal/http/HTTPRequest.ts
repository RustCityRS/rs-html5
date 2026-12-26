// 855 obf: bootstrap.beq.c
// 855 obf: bootstrap.beq
export class HTTPRequest {
    // 855 obf: bootstrap.beq.d
    static readonly #method_4077 = (arg0: string, arg1?: string, arg2?: number, arg3?: XMLHttpRequestResponseType) => {
        let var1 = false;
        let var2: ((arg0: XMLHttpRequest) => unknown) | undefined = undefined;
        let var3: number;
        const var4 = new XMLHttpRequest();
        if (arg2 !== undefined && arg2 > 0) {
            var3 = setTimeout(HTTPRequest.#method_4079, arg2, var4);
        }
        if (arg3 !== undefined) {
            var4.responseType = arg3;
        }
        var4.onreadystatechange = function onreadystatechange(): void {
            if (this.readyState === HTTPRequest.field_450) {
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

    // 855 obf: bootstrap.beq._xqm
    static readonly field_446: number = 0;

    // 855 obf: bootstrap.beq._xqn
    static readonly field_447: number = 1;

    // 855 obf: bootstrap.beq._xqo
    static readonly field_448: number = 2;

    // 855 obf: bootstrap.beq._pmo
    static readonly field_449: number = 3;

    // 855 obf: bootstrap.beq._xqp
    static readonly field_450: number = 4;

    // 855 obf: bootstrap.beq.get
    static get(arg0: string, arg1?: unknown[], arg2?: boolean, arg3?: number, arg4?: XMLHttpRequestResponseType): (arg0: unknown) => void {
        let var1 = arg0;
        let var2: string | undefined;
        if (arg2) {
            var2 = HTTPRequest.#method_4078(arg1);
        } else {
            let var3 = var1.indexOf('?') !== -1;
            if (arg1 !== undefined && arg1 !== null) {
                var1 += (var3 ? '&' : '?') + HTTPRequest.#method_4078(arg1);
                var3 = false;
            }
            var1 += (var3 ? '&' : '?') + 'antiCachingTimestamp=' + Date.now();
        }
        return HTTPRequest.#method_4077(var1, var2, arg3, arg4);
    }

    // 855 obf: bootstrap.beq.b
    static #method_4078(arg0?: unknown[]): string {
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

    // 855 obf: bootstrap.beq.a
    static #method_4079(arg0: { abort: () => void }): void {
        arg0.abort();
    }
}
