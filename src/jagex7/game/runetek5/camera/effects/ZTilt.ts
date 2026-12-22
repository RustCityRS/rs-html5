// 858 bootstrap.bqm (module 575)
import { CameraEffectType } from './CameraEffectType';
import { mat4 } from '../../../../glMatrix/mat4';
export function ZTilt(b) {
    const e = {} as {
        member8850: () => number;
        member8851: () => any;
        member8870: (h?: any) => void;
        update: (h?: any) => void;
        apply: (h?: any) => void;
        member6102: (h?: any) => void;
    };
    const d = CameraEffectType.member8826;
    e.member8850 = function () {
        return d;
    };
    let g;
    e.member8851 = function () {
        return g;
    };
    let c;
    e.member8870 = function (h) {
        c = h;
    };
    e.update = function (h) {};
    e.apply = function (h) {
        mat4.rotateZ(h, c);
    };
    e.member6102 = function (packet) {
        c = packet.gFloat();
    };
    if (b.member8852 !== undefined && b.member8871 !== undefined) {
        g = b.member8852;
        c = b.member8871;
    } else if (b.member8852 !== undefined && b.packet !== undefined) {
        g = b.member8852;
        c = b.packet.gFloat();
    } else {
        throw new Error('964 ');
    }
    b = undefined;
    return e;
}
