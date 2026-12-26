import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 854 obf: bootstrap.bgy.d
const field_5481 = [1, 0, 0];
// 854 obf: bootstrap.bgy.a
const field_5482 = [0, 1, 0];
// 854 obf: bootstrap.bgy.h
const field_5483 = [0, 0, 1];
// 854 obf: bootstrap.bgy.g
const field_5484 = quat4.create();
// 854 obf: bootstrap.bgy.e
const field_5485 = vec3.create();
// 854 obf: bootstrap.bgy.b
const field_5486 = vec2.create();

// 854 obf: bootstrap.bgy._cxs
const field_1875 = 90;

// 854 obf: bootstrap.bgy.c
// 854 obf: bootstrap.bgy
export class CameraHelpers {
    private constructor() {}

    // 854 obf: bootstrap.bgy._cxj
    static readonly field_1869: number = 128;

    // 854 obf: bootstrap.bgy._cxk
    static readonly field_1870: number = 384;

    // 854 obf: bootstrap.bgy._cxl
    static readonly field_1871: number = Math.PI / 8;

    // 854 obf: bootstrap.bgy._cxn
    static readonly field_1872: number = (3 * Math.PI) / 8;

    // 854 obf: bootstrap.bgy._cxp
    static readonly field_1873: number = 334;

    // 854 obf: bootstrap.bgy._cxr
    static readonly field_1874: number = 512 / 334;

    // 854 obf: bootstrap.bgy._cxs
    static readonly field_1875: number = field_1875;

    // 854 obf: bootstrap.bgy._cxt
    static readonly field_1876: number = field_1875;

    // 854 obf: bootstrap.bgy._cxv
    static readonly field_1877: number = 2400;

    // 854 obf: bootstrap.bgy._cxx
    static readonly field_1878: number = 100;

    // 854 obf: bootstrap.bgy._cxz
    static readonly field_1879: number = MapConstants.field_982 / 2;

    // 854 obf: bootstrap.bgy._cya
    static readonly field_1880: number = 256;

    // 854 obf: bootstrap.bgy._cyc
    static method_1940(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1849(arg0);
        arg1 = AngleConversion.method_1849(arg1);
        arg2 = AngleConversion.method_1849(arg2);
        quat4.method_705(field_5482, -arg1, arg3);
        quat4.method_40(arg3, field_5481, field_5485);
        quat4.method_705(field_5485, arg0, field_5484);

        quat4.method_24(field_5484, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_40(arg3, field_5483, field_5485);
        quat4.method_705(field_5485, arg2, field_5484);

        quat4.method_24(field_5484, arg3, arg3);
    }

    // 854 obf: bootstrap.bgy._cye
    static method_1941(arg0: number[] | Float32Array<ArrayBufferLike>): { field_1881: number; field_1882: number } {
        quat4.set(arg0, field_5484);
        quat4.method_40(field_5484, field_5483, field_5485);
        field_5486[0] = field_5485[0];
        field_5486[1] = field_5485[2];
        let var1 = Math.acos(
            vec2.length(field_5486) / (vec3.length as ((arg0: typeof field_5485) => number) & typeof vec3.length)(field_5485)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_5485[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1850(var1) % AngleUtils_.field_1842) >> AngleUtils_.field_1843;
        let var2 = Math.acos(field_5485[2] / vec2.length(field_5486));
        if (var2 === null) {
            var2 = 0;
        } else if (field_5485[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1850(var2) % AngleUtils_.field_1842) >> AngleUtils_.field_1843;
        return {
            field_1881: var1,
            field_1882: var2
        };
    }

    // 854 obf: bootstrap.bgy._cyh
    static method_1942(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1766(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
