// 780 obf: e.djc.a
// 780 obf: e.djc
export class ClientPlatform {
    private constructor() {}

    // 780 obf: e.djc._brg
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 780 obf: e.djc._brh
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 780 obf: e.djc._brj
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
