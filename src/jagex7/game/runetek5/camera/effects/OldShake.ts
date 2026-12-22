// 858 bootstrap.bbh (module 727)
import { vec3 } from '../../../../glMatrix/vec3';
import { mat4 } from '../../../../glMatrix/mat4';
import { CameraEffectType } from './CameraEffectType';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { ShakeMode } from './ShakeMode';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
export function OldShake(o) {
    const d = {} as { member8850: () => number; member8851: () => any; update: (r?: any) => void; apply: (r?: any) => void };
    const q = [0, 0, 1];
    const h = vec3.create();
    const i = vec3.create();
    const c = mat4.create();
    const j = CameraEffectType.member8824;
    d.member8850 = function () {
        return j;
    };
    let n;
    d.member8851 = function () {
        return n;
    };
    let e;
    let m;
    let k;
    let position;
    let b;
    d.update = function (r) {
        position += r / GameShell.member3542;
    };
    d.apply = function (r) {
        let t = Math.sin(position * (k / 100)) * m;
        t += Math.random() * (b * 2 + 1) - b;
        switch (e) {
            case ShakeMode.member8842:
                h[0] = t;
                h[1] = 0;
                h[2] = 0;
                mat4.translate(r, h);
                break;
            case ShakeMode.member8843:
                h[0] = 0;
                h[1] = t;
                h[2] = 0;
                mat4.translate(r, h);
                break;
            case ShakeMode.member8844:
                h[0] = 0;
                h[1] = 0;
                h[2] = t;
                mat4.translate(r, h);
                break;
            case ShakeMode.member8849:
                t = AngleConversion.member4655(t);
                mat4.toRotationMat(r, c);
                mat4.multiplyVec3(c, q, h);
                vec3.normalize(h);
                vec3.set(h, i);
                i[1] = 0;
                vec3.normalize(i);
                var s = Math.acos(vec3.dot(i, h)) - t;
                if (s < Math.PI / 8) {
                    t -= Math.PI / 8 - s;
                }
                if (s > (3 * Math.PI) / 8) {
                    t += s - (3 * Math.PI) / 8;
                }
                mat4.rotateX(r, t);
                break;
            case ShakeMode.member8848:
                t = AngleConversion.member4655(t);
                mat4.rotateY(r, t);
                break;
        }
    };
    if (
        o.member3672 !== undefined &&
        o.member4620 !== undefined &&
        o.member8853 !== undefined &&
        o.position !== undefined &&
        o.random !== undefined
    ) {
        n = o.member3672;
        if (o.member3672 === ShakeMode.member8847) {
            throw new Error('1329 ');
        }
        e = o.member3672;
        m = o.member4620;
        k = o.member8853;
        position = o.position;
        b = o.random;
    } else {
        throw new Error('1330 ');
    }
    o = undefined;
    return d;
}
