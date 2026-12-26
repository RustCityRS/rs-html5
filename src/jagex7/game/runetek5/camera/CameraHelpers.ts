import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 780 obf: bootstrap.rv.d
const field_5457 = [1, 0, 0];
// 780 obf: bootstrap.rv.a
const field_5458 = [0, 1, 0];
// 780 obf: bootstrap.rv.g
const field_5459 = [0, 0, 1];
// 780 obf: bootstrap.rv.f
const field_5460 = quat4.create();
// 780 obf: bootstrap.rv.e
const field_5461 = vec3.create();
// 780 obf: bootstrap.rv.b
const field_5462 = vec2.create();

// 780 obf: bootstrap.rv._cvy
const field_2865 = 90;

// 780 obf: bootstrap.rv.c
// 780 obf: bootstrap.rv
export class CameraHelpers {
    private constructor() {}

    // 780 obf: bootstrap.rv._cvq
    static readonly field_2859: number = 128;

    // 780 obf: bootstrap.rv._cvr
    static readonly field_2860: number = 384;

    // 780 obf: bootstrap.rv._cvs
    static readonly field_2861: number = Math.PI / 8;

    // 780 obf: bootstrap.rv._cvt
    static readonly field_2862: number = (3 * Math.PI) / 8;

    // 780 obf: bootstrap.rv._cvv
    static readonly field_2863: number = 334;

    // 780 obf: bootstrap.rv._cvx
    static readonly field_2864: number = 512 / 334;

    // 780 obf: bootstrap.rv._cvy
    static readonly field_2865: number = field_2865;

    // 780 obf: bootstrap.rv._cwa
    static readonly field_2866: number = field_2865;

    // 780 obf: bootstrap.rv._cwc
    static readonly field_2867: number = 2400;

    // 780 obf: bootstrap.rv._cwd
    static readonly field_2868: number = 100;

    // 780 obf: bootstrap.rv._cwe
    static readonly field_2869: number = MapConstants.field_937 / 2;

    // 780 obf: bootstrap.rv._cwg
    static readonly field_2870: number = 256;

    // 780 obf: bootstrap.rv._cwh
    static method_2263(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1822(arg0);
        arg1 = AngleConversion.method_1822(arg1);
        arg2 = AngleConversion.method_1822(arg2);
        quat4.method_957(field_5458, -arg1, arg3);
        quat4.method_38(arg3, field_5457, field_5461);
        quat4.method_957(field_5461, arg0, field_5460);

        quat4.method_24(field_5460, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_38(arg3, field_5459, field_5461);
        quat4.method_957(field_5461, arg2, field_5460);

        quat4.method_24(field_5460, arg3, arg3);
    }

    // 780 obf: bootstrap.rv._cwi
    static method_2264(arg0: number[] | Float32Array<ArrayBufferLike>): { field_2871: number; field_2872: number } {
        quat4.set(arg0, field_5460);
        quat4.method_38(field_5460, field_5459, field_5461);
        field_5462[0] = field_5461[0];
        field_5462[1] = field_5461[2];
        let var1 = Math.acos(
            vec2.length(field_5462) / (vec3.length as ((arg0: typeof field_5461) => number) & typeof vec3.length)(field_5461)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_5461[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1823(var1) % AngleUtils_.field_1454) >> AngleUtils_.field_1455;
        let var2 = Math.acos(field_5461[2] / vec2.length(field_5462));
        if (var2 === null) {
            var2 = 0;
        } else if (field_5461[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1823(var2) % AngleUtils_.field_1454) >> AngleUtils_.field_1455;
        return {
            field_2871: var1,
            field_2872: var2
        };
    }

    // 780 obf: bootstrap.rv._cwn
    static method_2265(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1486(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
