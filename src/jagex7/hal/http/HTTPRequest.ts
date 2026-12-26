// 789 obf: bootstrap.gb.b
// 789 obf: bootstrap.gb
export class HTTPRequest {
    // 789 obf: bootstrap.gb.c
    static readonly #method_4292 = (arg0: string, arg1?: string, arg2?: number, arg3?: XMLHttpRequestResponseType) => {
        let var1 = false;
        let var2: ((arg0: XMLHttpRequest) => unknown) | undefined = undefined;
        let var3: number;
        const var4 = new XMLHttpRequest();
        if (arg2 !== undefined && arg2 > 0) {
            var3 = setTimeout(HTTPRequest.#method_4294, arg2, var4);
        }
        if (arg3 !== undefined) {
            var4.responseType = arg3;
        }
        var4.onreadystatechange = function onreadystatechange(): void {
            if (this.readyState === HTTPRequest.field_940) {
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

    // 789 obf: bootstrap.gb._wjt
    static readonly field_936: number = 0;

    // 789 obf: bootstrap.gb._wjv
    static readonly field_937: number = 1;

    // 789 obf: bootstrap.gb._wjx
    static readonly field_938: number = 2;

    // 789 obf: bootstrap.gb._oxk
    static readonly field_939: number = 3;

    // 789 obf: bootstrap.gb._wjy
    static readonly field_940: number = 4;

    // 789 obf: bootstrap.gb.get
    static get(arg0: string, arg1?: unknown[], arg2?: boolean, arg3?: number, arg4?: XMLHttpRequestResponseType): (arg0: unknown) => void {
        let var1 = arg0;
        let var2: string | undefined;
        if (arg2) {
            var2 = HTTPRequest.#method_4293(arg1);
        } else {
            let var3 = var1.indexOf('?') !== -1;
            if (arg1 !== undefined && arg1 !== null) {
                var1 += (var3 ? '&' : '?') + HTTPRequest.#method_4293(arg1);
                var3 = false;
            }
            var1 += (var3 ? '&' : '?') + 'antiCachingTimestamp=' + Date.now();
        }
        return HTTPRequest.#method_4292(var1, var2, arg3, arg4);
    }

    // 789 obf: bootstrap.gb.d
    static #method_4293(arg0?: unknown[]): string {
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

    // 789 obf: bootstrap.gb.a
    static #method_4294(arg0: { abort: () => void }): void {
        arg0.abort();
    }
}
