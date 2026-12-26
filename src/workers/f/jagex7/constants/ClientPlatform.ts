// 831 obf: f.fmd.a
// 831 obf: f.fmd
export class ClientPlatform {
    private constructor() {}

    // 831 obf: f.fmd._brg
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 831 obf: f.fmd._brh
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 831 obf: f.fmd._brj
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
