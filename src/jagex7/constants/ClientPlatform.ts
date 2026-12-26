// 822 obf: bootstrap.bwl.a
// 822 obf: bootstrap.bwl
export class ClientPlatform {
    private constructor() {}

    // 822 obf: bootstrap.bwl._bir
    static method_39(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 822 obf: bootstrap.bwl._bis
    static method_40(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 822 obf: bootstrap.bwl._biv
    static method_41(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
