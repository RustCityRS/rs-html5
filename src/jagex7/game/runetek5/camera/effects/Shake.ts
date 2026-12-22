// 858 bootstrap.bzu (module 570)
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEffectType } from './CameraEffectType';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { ShakeMode } from './ShakeMode';
import { mat4 } from '../../../../glMatrix/mat4';
export function Shake(m) {
    const b = {} as {
        member8850: () => number;
        member8851: () => any;
        update: (n?: any) => void;
        apply: (n?: any) => void;
        member6102: (n?: any) => void;
    };
    const g = vec3.create();
    const h = CameraEffectType.member8825;
    b.member8850 = function () {
        return h;
    };
    let j;
    b.member8851 = function () {
        return j;
    };
    let c;
    let k;
    let i;
    let e = 0;
    b.update = function (n) {
        e += (i * n) / GameShell.member3542;
    };
    b.apply = function (n) {
        const o = Math.sin(e) * k;
        switch (c) {
            case ShakeMode.member8842:
                g[0] = o;
                g[1] = 0;
                g[2] = 0;
                mat4.translate(n, g);
                break;
            case ShakeMode.member8843:
                g[0] = 0;
                g[1] = o;
                g[2] = 0;
                mat4.translate(n, g);
                break;
            case ShakeMode.member8844:
                g[0] = 0;
                g[1] = 0;
                g[2] = o;
                mat4.translate(n, g);
                break;
            case ShakeMode.member8845:
                mat4.rotateX(n, o);
                break;
            case ShakeMode.member8846:
                mat4.rotateY(n, o);
                break;
            case ShakeMode.member8847:
                mat4.rotateZ(n, o);
                break;
        }
    };
    b.member6102 = function (packet) {
        c = packet.g1();
        k = packet.gFloat();
        i = packet.gFloat();
    };
    const d = b.member6102;
    if (m.member8852 !== undefined && m.member3672 !== undefined && m.member4620 !== undefined && m.member8853 !== undefined) {
        j = m.member8852;
        c = m.member3672;
        k = m.member4620;
        i = m.member8853;
    } else if (m.member8852 !== undefined && m.packet !== undefined) {
        j = m.member8852;
        d(m.packet);
    } else {
        throw new Error('1348 ');
    }
    m = undefined;
    return b;
}
