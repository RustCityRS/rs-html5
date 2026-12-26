// 831 obf: bootstrap.bxd.a
// 831 obf: bootstrap.bxd
export class ClientPlatform {
    private constructor() {}

    // 831 obf: bootstrap.bxd._bjp
    static method_760(): boolean {
        return window.navigator.userAgent.indexOf('Mac OS X') >= 0;
    }

    // 831 obf: bootstrap.bxd._bjq
    static method_761(): boolean {
        return window.navigator.userAgent.indexOf('Windows') >= 0;
    }

    // 831 obf: bootstrap.bxd._bjs
    static method_762(): boolean {
        return window.navigator.userAgent.indexOf('Linux') >= 0;
    }
}
