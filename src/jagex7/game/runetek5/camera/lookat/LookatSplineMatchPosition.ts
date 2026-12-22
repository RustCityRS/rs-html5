// 858 bootstrap.cbc (module 565)
import { BSplineCubic } from '../spline/BSplineCubic';
export function LookatSplineMatchPosition() {
    const b = {} as {
        member8803: (e?: any, g?: any) => void;
        ready: () => boolean;
        update: () => void;
        member6098: (e?: any) => void;
        member6091: (e?: any) => void;
        member6101: () => any;
        member6102: (g?: any, e?: any) => void;
    };
    let d;
    let c;
    b.member8803 = function (e, g) {
        d = e;
        c = g;
    };
    b.ready = function () {
        return d !== undefined;
    };
    b.update = function () {};
    b.member6098 = function (e) {
        d.member8786(c.getParameterFromWorldDistance(), e);
    };
    b.member6091 = function (e) {
        d.member8786(c.getParameterFromWorldDistance(), e);
    };
    b.member6101 = function () {
        return d.member8788(c.getParameterFromWorldDistance());
    };
    b.member6102 = function (packet, e) {
        d = BSplineCubic({
            packet: packet
        });
    };
    return b;
}
