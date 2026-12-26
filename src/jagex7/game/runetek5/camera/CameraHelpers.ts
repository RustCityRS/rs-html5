import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 855 obf: bootstrap.bed.d
const field_5707 = [1, 0, 0];
// 855 obf: bootstrap.bed.a
const field_5708 = [0, 1, 0];
// 855 obf: bootstrap.bed.h
const field_5709 = [0, 0, 1];
// 855 obf: bootstrap.bed.g
const field_5710 = quat4.create();
// 855 obf: bootstrap.bed.e
const field_5711 = vec3.create();
// 855 obf: bootstrap.bed.b
const field_5712 = vec2.create();

// 855 obf: bootstrap.bed._cxk
const field_2427 = 90;

// 855 obf: bootstrap.bed.c
// 855 obf: bootstrap.bed
export class CameraHelpers {
    private constructor() {}

    // 855 obf: bootstrap.bed._cxa
    static readonly field_2421: number = 128;

    // 855 obf: bootstrap.bed._cxc
    static readonly field_2422: number = 384;

    // 855 obf: bootstrap.bed._cxe
    static readonly field_2423: number = Math.PI / 8;

    // 855 obf: bootstrap.bed._cxf
    static readonly field_2424: number = (3 * Math.PI) / 8;

    // 855 obf: bootstrap.bed._cxh
    static readonly field_2425: number = 334;

    // 855 obf: bootstrap.bed._cxj
    static readonly field_2426: number = 512 / 334;

    // 855 obf: bootstrap.bed._cxk
    static readonly field_2427: number = field_2427;

    // 855 obf: bootstrap.bed._cxl
    static readonly field_2428: number = field_2427;

    // 855 obf: bootstrap.bed._cxn
    static readonly field_2429: number = 2400;

    // 855 obf: bootstrap.bed._cxp
    static readonly field_2430: number = 100;

    // 855 obf: bootstrap.bed._cxq
    static readonly field_2431: number = MapConstants.field_1418 / 2;

    // 855 obf: bootstrap.bed._cxr
    static readonly field_2432: number = 256;

    // 855 obf: bootstrap.bed._cxs
    static method_2200(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_312(arg0);
        arg1 = AngleConversion.method_312(arg1);
        arg2 = AngleConversion.method_312(arg2);
        quat4.method_781(field_5708, -arg1, arg3);
        quat4.method_322(arg3, field_5707, field_5711);
        quat4.method_781(field_5711, arg0, field_5710);

        quat4.method_326(field_5710, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_322(arg3, field_5709, field_5711);
        quat4.method_781(field_5711, arg2, field_5710);

        quat4.method_326(field_5710, arg3, arg3);
    }

    // 855 obf: bootstrap.bed._cxt
    static method_2201(arg0: number[] | Float32Array<ArrayBufferLike>): { field_2433: number; field_2434: number } {
        quat4.set(arg0, field_5710);
        quat4.method_322(field_5710, field_5709, field_5711);
        field_5712[0] = field_5711[0];
        field_5712[1] = field_5711[2];
        let var1 = Math.acos(
            vec2.length(field_5712) / (vec3.length as ((arg0: typeof field_5711) => number) & typeof vec3.length)(field_5711)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_5711[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_313(var1) % AngleUtils_.field_585) >> AngleUtils_.field_586;
        let var2 = Math.acos(field_5711[2] / vec2.length(field_5712));
        if (var2 === null) {
            var2 = 0;
        } else if (field_5711[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_313(var2) % AngleUtils_.field_585) >> AngleUtils_.field_586;
        return {
            field_2433: var1,
            field_2434: var2
        };
    }

    // 855 obf: bootstrap.bed._cxx
    static method_2202(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_2194(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
