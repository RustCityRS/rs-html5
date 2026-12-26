import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 789 obf: bootstrap.hg.d
const field_5388 = [1, 0, 0];
// 789 obf: bootstrap.hg.a
const field_5389 = [0, 1, 0];
// 789 obf: bootstrap.hg.g
const field_5390 = [0, 0, 1];
// 789 obf: bootstrap.hg.f
const field_5391 = quat4.create();
// 789 obf: bootstrap.hg.e
const field_5392 = vec3.create();
// 789 obf: bootstrap.hg.b
const field_5393 = vec2.create();

// 789 obf: bootstrap.hg._cwx
const field_2164 = 90;

// 789 obf: bootstrap.hg.c
// 789 obf: bootstrap.hg
export class CameraHelpers {
    private constructor() {}

    // 789 obf: bootstrap.hg._cwo
    static readonly field_2158: number = 128;

    // 789 obf: bootstrap.hg._cwq
    static readonly field_2159: number = 384;

    // 789 obf: bootstrap.hg._cwr
    static readonly field_2160: number = Math.PI / 8;

    // 789 obf: bootstrap.hg._cwt
    static readonly field_2161: number = (3 * Math.PI) / 8;

    // 789 obf: bootstrap.hg._cwv
    static readonly field_2162: number = 334;

    // 789 obf: bootstrap.hg._cww
    static readonly field_2163: number = 512 / 334;

    // 789 obf: bootstrap.hg._cwx
    static readonly field_2164: number = field_2164;

    // 789 obf: bootstrap.hg._cwy
    static readonly field_2165: number = field_2164;

    // 789 obf: bootstrap.hg._cxa
    static readonly field_2166: number = 2400;

    // 789 obf: bootstrap.hg._cxc
    static readonly field_2167: number = 100;

    // 789 obf: bootstrap.hg._cxd
    static readonly field_2168: number = MapConstants.field_101 / 2;

    // 789 obf: bootstrap.hg._cxf
    static readonly field_2169: number = 256;

    // 789 obf: bootstrap.hg._cxg
    static method_1959(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1578(arg0);
        arg1 = AngleConversion.method_1578(arg1);
        arg2 = AngleConversion.method_1578(arg2);
        quat4.method_567(field_5389, -arg1, arg3);
        quat4.method_414(arg3, field_5388, field_5392);
        quat4.method_567(field_5392, arg0, field_5391);

        quat4.method_371(field_5391, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_414(arg3, field_5390, field_5392);
        quat4.method_567(field_5392, arg2, field_5391);

        quat4.method_371(field_5391, arg3, arg3);
    }

    // 789 obf: bootstrap.hg._cxh
    static method_1960(arg0: number[] | Float32Array<ArrayBufferLike>): { field_2170: number; field_2171: number } {
        quat4.set(arg0, field_5391);
        quat4.method_414(field_5391, field_5390, field_5392);
        field_5393[0] = field_5392[0];
        field_5393[1] = field_5392[2];
        let var1 = Math.acos(
            vec2.length(field_5393) / (vec3.length as ((arg0: typeof field_5392) => number) & typeof vec3.length)(field_5392)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_5392[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1579(var1) % AngleUtils_.field_1587) >> AngleUtils_.field_1588;
        let var2 = Math.acos(field_5392[2] / vec2.length(field_5393));
        if (var2 === null) {
            var2 = 0;
        } else if (field_5392[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1579(var2) % AngleUtils_.field_1587) >> AngleUtils_.field_1588;
        return {
            field_2170: var1,
            field_2171: var2
        };
    }

    // 789 obf: bootstrap.hg._cxk
    static method_1961(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1797(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
