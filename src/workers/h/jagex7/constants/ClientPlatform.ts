// 855 obf: h.fmd.a
// 855 obf: h.fmd
export class ClientPlatform {
    private constructor() {}

    // 855 obf: h.fmd._brg
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 855 obf: h.fmd._brh
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 855 obf: h.fmd._brj
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
