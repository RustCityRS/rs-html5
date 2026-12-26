import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 831 obf: bootstrap.pd.d
const field_6016 = [1, 0, 0];
// 831 obf: bootstrap.pd.a
const field_6017 = [0, 1, 0];
// 831 obf: bootstrap.pd.h
const field_6018 = [0, 0, 1];
// 831 obf: bootstrap.pd.g
const field_6019 = quat4.create();
// 831 obf: bootstrap.pd.e
const field_6020 = vec3.create();
// 831 obf: bootstrap.pd.b
const field_6021 = vec2.create();

// 831 obf: bootstrap.pd._cxv
const field_3188 = 90;

// 831 obf: bootstrap.pd.c
// 831 obf: bootstrap.pd
export class CameraHelpers {
    private constructor() {}

    // 831 obf: bootstrap.pd._cxo
    static readonly field_3182: number = 128;

    // 831 obf: bootstrap.pd._cxq
    static readonly field_3183: number = 384;

    // 831 obf: bootstrap.pd._cxr
    static readonly field_3184: number = Math.PI / 8;

    // 831 obf: bootstrap.pd._cxs
    static readonly field_3185: number = (3 * Math.PI) / 8;

    // 831 obf: bootstrap.pd._cxt
    static readonly field_3186: number = 334;

    // 831 obf: bootstrap.pd._cxu
    static readonly field_3187: number = 512 / 334;

    // 831 obf: bootstrap.pd._cxv
    static readonly field_3188: number = field_3188;

    // 831 obf: bootstrap.pd._cxx
    static readonly field_3189: number = field_3188;

    // 831 obf: bootstrap.pd._cxy
    static readonly field_3190: number = 2400;

    // 831 obf: bootstrap.pd._cxz
    static readonly field_3191: number = 100;

    // 831 obf: bootstrap.pd._cya
    static readonly field_3192: number = MapConstants.field_912 / 2;

    // 831 obf: bootstrap.pd._cyc
    static readonly field_3193: number = 256;

    // 831 obf: bootstrap.pd._cyd
    static method_2728(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1631(arg0);
        arg1 = AngleConversion.method_1631(arg1);
        arg2 = AngleConversion.method_1631(arg2);
        quat4.method_605(field_6017, -arg1, arg3);
        quat4.method_368(arg3, field_6016, field_6020);
        quat4.method_605(field_6020, arg0, field_6019);

        quat4.method_185(field_6019, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_368(arg3, field_6018, field_6020);
        quat4.method_605(field_6020, arg2, field_6019);

        quat4.method_185(field_6019, arg3, arg3);
    }

    // 831 obf: bootstrap.pd._cye
    static method_2729(arg0: number[] | Float32Array<ArrayBufferLike>): { field_3194: number; field_3195: number } {
        quat4.set(arg0, field_6019);
        quat4.method_368(field_6019, field_6018, field_6020);
        field_6021[0] = field_6020[0];
        field_6021[1] = field_6020[2];
        let var1 = Math.acos(
            vec2.length(field_6021) / (vec3.length as ((arg0: typeof field_6020) => number) & typeof vec3.length)(field_6020)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_6020[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1632(var1) % AngleUtils_.field_2153) >> AngleUtils_.field_2154;
        let var2 = Math.acos(field_6020[2] / vec2.length(field_6021));
        if (var2 === null) {
            var2 = 0;
        } else if (field_6020[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1632(var2) % AngleUtils_.field_2153) >> AngleUtils_.field_2154;
        return {
            field_3194: var1,
            field_3195: var2
        };
    }

    // 831 obf: bootstrap.pd._cyj
    static method_2730(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1823(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
