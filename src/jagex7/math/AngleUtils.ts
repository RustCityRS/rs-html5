// 858 bootstrap.bky (module 379)
export class AngleUtils {
    declare static member4428: number;
    declare static member4429: number;
    declare static member4430: number;
    declare static member4431: any;
    static member4432(b, d) {
        if (b === 0 && d === 0) {
            return 0;
        }
        let c = Math.atan2(b, d);
        if (c > 0) {
            c -= Math.PI;
        } else {
            c += Math.PI;
        }
        return c;
    }
    static member4433(b) {
        while (b > Math.PI) {
            b -= 2 * Math.PI;
        }
        while (b <= -Math.PI) {
            b += 2 * Math.PI;
        }
        return b;
    }
}
AngleUtils.member4428 = 14;
AngleUtils.member4429 = 16384;
AngleUtils.member4430 = 3;
AngleUtils.member4431 = AngleUtils.member4429 >> AngleUtils.member4430;
