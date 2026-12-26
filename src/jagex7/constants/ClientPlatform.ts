// 858 obf: bootstrap.bvy.a
// 858 obf: bootstrap.bvy
export class ClientPlatform {
    private constructor() {}

    // 858 obf: bootstrap.bvy._bjm
    static isMacOS(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 858 obf: bootstrap.bvy._bjo
    static isWindows(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 858 obf: bootstrap.bvy._bjq
    static isLinux(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
