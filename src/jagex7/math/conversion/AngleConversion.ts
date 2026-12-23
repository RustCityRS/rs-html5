// 858 bootstrap.ye (module 400)
import { AngleConstants } from './AngleConstants';
import { AngleUtils } from '../AngleUtils';

export class AngleConversion {
    static normaliseAngle(e: number) {
        e = e % AngleConstants.member4653;
        if (e < 0) {
            e += AngleConstants.member4653;
        }
        if (e <= AngleConstants.member4652) {
            return (e * Math.PI) / AngleConstants.member4652;
        } else {
            return ((e - AngleConstants.member4653) * Math.PI) / AngleConstants.member4652;
        }
    }

    static member4656(e: number) {
        return a(e << AngleConstants.member4654);
    }

    static member4657(e: number) {
        e = e % (2 * Math.PI);
        if (e < 0) {
            e += 2 * Math.PI;
        }
        return Math.floor((e * AngleConstants.member4653) / (2 * Math.PI));
    }

    static member4658(e: number) {
        return b(e) >> AngleConstants.member4654;
    }

    static member4659(g: number) {
        let e = (g * Math.PI) / 4;
        e = AngleUtils.member4433(e);
        if (e > 0) {
            e -= Math.PI;
        } else {
            e += Math.PI;
        }
        return e;
    }
}
const a = AngleConversion.normaliseAngle;

const b = AngleConversion.member4657;
