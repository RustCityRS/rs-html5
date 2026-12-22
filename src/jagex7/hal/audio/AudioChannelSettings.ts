// 858 bootstrap.bou (module 248)
import { AudioChannelConstants } from './AudioChannelConstants';
export function AudioChannelSettings() {
    const g = {} as { member3014: any; member3015: any; member3016: any; member3017: any; member3018: typeof i; member3019: typeof h };
    const e = new Array();
    let d = 0;
    const c = new Array();
    let b = 0;
    const i = function () {
        e[AudioChannelConstants.member3009] = 0;
        e[AudioChannelConstants.member3010] = 100;
        e[AudioChannelConstants.member3011] = 0;
        d = 0;
        c[0] = 0;
        b = 5;
        g.member3014 = e;
        g.member3015 = d;
        g.member3016 = c;
        g.member3017 = b;
    };
    g.member3018 = i;
    const h = function (j) {
        g.member3017 = j;
    };
    g.member3019 = h;
    return g;
}
