// 831 obf: d.djc.a
// 831 obf: d.djc
export class ClientPlatform {
    private constructor() {}

    // 831 obf: d.djc._brg
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 831 obf: d.djc._internal_brh
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 831 obf: d.djc._brj
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
