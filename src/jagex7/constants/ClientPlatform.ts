// 858 f.djc, g.fmd, bootstrap.bvy (module 136)
export class ClientPlatform {
    static isMacOS() {
        const b = window.navigator.userAgent.indexOf('Mac OS X') >= 0;
        return b;
    }

    static isWindows() {
        const b = window.navigator.userAgent.indexOf('Windows') >= 0;
        return b;
    }

    static isLinux() {
        const b = window.navigator.userAgent.indexOf('Linux') >= 0;
        return b;
    }
}
