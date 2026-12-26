// 855 obf: bootstrap.bbq.a
// 855 obf: bootstrap.bbq
export class ClientPlatform {
    private constructor() {}

    // 855 obf: bootstrap.bbq._bii
    static method_172(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 855 obf: bootstrap.bbq._bik
    static method_173(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 855 obf: bootstrap.bbq._bil
    static method_174(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
