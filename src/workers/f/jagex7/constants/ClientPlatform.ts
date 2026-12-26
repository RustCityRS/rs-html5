// 855 obf: f.djc.a
// 855 obf: f.djc
export class ClientPlatform {
    private constructor() {}

    // 855 obf: f.djc._brg
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 855 obf: f.djc._brh
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 855 obf: f.djc._brj
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
