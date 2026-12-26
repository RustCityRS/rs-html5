// 822 obf: g.fmd.a
// 822 obf: g.fmd
export class ClientPlatform {
    private constructor() {}

    // 822 obf: g.fmd._brg
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 822 obf: g.fmd._brh
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 822 obf: g.fmd._brj
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
