// 858 bootstrap.bky (module 379)
export class AngleUtils {
    static readonly member4428: number = 14;
    static readonly member4429: number = 16384;
    static readonly member4430: number = 3;
    static readonly member4431: number = AngleUtils.member4429 >> AngleUtils.member4430;

    static member4432(b: number, d: number) {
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

    static member4433(b: number) {
        while (b > Math.PI) {
            b -= 2 * Math.PI;
        }
        while (b <= -Math.PI) {
            b += 2 * Math.PI;
        }
        return b;
    }
}
