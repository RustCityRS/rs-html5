import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 858 obf: bootstrap.bcx.d
const field_3769 = [1, 0, 0];
// 858 obf: bootstrap.bcx.a
const field_3770 = [0, 1, 0];
// 858 obf: bootstrap.bcx.h
const field_3771 = [0, 0, 1];
// 858 obf: bootstrap.bcx.g
const field_3772 = quat4.create();
// 858 obf: bootstrap.bcx.e
const field_3773 = vec3.create();
// 858 obf: bootstrap.bcx.b
const field_3774 = vec2.create();

// 858 obf: bootstrap.bcx._cyd
const field_1415 = 90;

// 858 obf: bootstrap.bcx.c
// 858 obf: bootstrap.bcx
export class CameraHelpers {
    private constructor() {}

    // 858 obf: bootstrap.bcx._cxv
    static readonly field_1409: number = 128;

    // 858 obf: bootstrap.bcx._cxx
    static readonly field_1410: number = 384;

    // 858 obf: bootstrap.bcx._cxy
    static readonly field_1411: number = Math.PI / 8;

    // 858 obf: bootstrap.bcx._cxz
    static readonly field_1412: number = (3 * Math.PI) / 8;

    // 858 obf: bootstrap.bcx._cya
    static readonly field_1413: number = 334;

    // 858 obf: bootstrap.bcx._cyc
    static readonly field_1414: number = 512 / 334;

    // 858 obf: bootstrap.bcx._cyd
    static readonly field_1415: number = field_1415;

    // 858 obf: bootstrap.bcx._cye
    static readonly field_1416: number = field_1415;

    // 858 obf: bootstrap.bcx._cyf
    static readonly field_1417: number = 2400;

    // 858 obf: bootstrap.bcx._cyh
    static readonly field_1418: number = 100;

    // 858 obf: bootstrap.bcx._cyj
    static readonly field_1419: number = MapConstants.FINE_PER_TILE / 2;

    // 858 obf: bootstrap.bcx._cyl
    static readonly field_1420: number = 256;

    // 858 obf: bootstrap.bcx._cym
    static method_1389(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1385(arg0);
        arg1 = AngleConversion.method_1385(arg1);
        arg2 = AngleConversion.method_1385(arg2);
        quat4.fromAngleAxis(field_3770, -arg1, arg3);
        quat4.multiplyVec3(arg3, field_3769, field_3773);
        quat4.fromAngleAxis(field_3773, arg0, field_3772);

        quat4.multiply(field_3772, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.multiplyVec3(arg3, field_3771, field_3773);
        quat4.fromAngleAxis(field_3773, arg2, field_3772);

        quat4.multiply(field_3772, arg3, arg3);
    }

    // 858 obf: bootstrap.bcx._cyn
    static method_1390(arg0: number[] | Float32Array<ArrayBufferLike>): { field_1421: number; field_1422: number } {
        quat4.set(arg0, field_3772);
        quat4.multiplyVec3(field_3772, field_3771, field_3773);
        field_3774[0] = field_3773[0];
        field_3774[1] = field_3773[2];
        let var1 = Math.acos(vec2.length(field_3774) / vec3.length(field_3773));
        if (var1 === null) {
            var1 = 0;
        } else if (field_3773[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1386(var1) % AngleUtils_.field_1319) >> AngleUtils_.field_1320;
        let var2 = Math.acos(field_3773[2] / vec2.length(field_3774));
        if (var2 === null) {
            var2 = 0;
        } else if (field_3773[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1386(var2) % AngleUtils_.field_1319) >> AngleUtils_.field_1320;
        return {
            field_1421: var1,
            field_1422: var2
        };
    }

    // 858 obf: bootstrap.bcx._cyr
    static method_1391(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1139(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
