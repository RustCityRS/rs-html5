import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 822 obf: bootstrap.bsn.d
const field_5434 = [1, 0, 0];
// 822 obf: bootstrap.bsn.a
const field_5435 = [0, 1, 0];
// 822 obf: bootstrap.bsn.h
const field_5436 = [0, 0, 1];
// 822 obf: bootstrap.bsn.g
const field_5437 = quat4.create();
// 822 obf: bootstrap.bsn.e
const field_5438 = vec3.create();
// 822 obf: bootstrap.bsn.b
const field_5439 = vec2.create();

// 822 obf: bootstrap.bsn._cxn
const field_1849 = 90;

// 822 obf: bootstrap.bsn.c
// 822 obf: bootstrap.bsn
export class CameraHelpers {
    private constructor() {}

    // 822 obf: bootstrap.bsn._cxg
    static readonly field_1843: number = 128;

    // 822 obf: bootstrap.bsn._cxh
    static readonly field_1844: number = 384;

    // 822 obf: bootstrap.bsn._cxi
    static readonly field_1845: number = Math.PI / 8;

    // 822 obf: bootstrap.bsn._cxj
    static readonly field_1846: number = (3 * Math.PI) / 8;

    // 822 obf: bootstrap.bsn._cxk
    static readonly field_1847: number = 334;

    // 822 obf: bootstrap.bsn._cxl
    static readonly field_1848: number = 512 / 334;

    // 822 obf: bootstrap.bsn._cxn
    static readonly field_1849: number = field_1849;

    // 822 obf: bootstrap.bsn._cxo
    static readonly field_1850: number = field_1849;

    // 822 obf: bootstrap.bsn._cxq
    static readonly field_1851: number = 2400;

    // 822 obf: bootstrap.bsn._cxs
    static readonly field_1852: number = 100;

    // 822 obf: bootstrap.bsn._cxu
    static readonly field_1853: number = MapConstants.field_1133 / 2;

    // 822 obf: bootstrap.bsn._cxv
    static readonly field_1854: number = 256;

    // 822 obf: bootstrap.bsn._cxw
    static method_1937(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1604(arg0);
        arg1 = AngleConversion.method_1604(arg1);
        arg2 = AngleConversion.method_1604(arg2);
        quat4.method_546(field_5435, -arg1, arg3);
        quat4.method_243(arg3, field_5434, field_5438);
        quat4.method_546(field_5438, arg0, field_5437);

        quat4.method_227(field_5437, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_243(arg3, field_5436, field_5438);
        quat4.method_546(field_5438, arg2, field_5437);

        quat4.method_227(field_5437, arg3, arg3);
    }

    // 822 obf: bootstrap.bsn._cxx
    static method_1938(arg0: number[] | Float32Array<ArrayBufferLike>): { field_1855: number; field_1856: number } {
        quat4.set(arg0, field_5437);
        quat4.method_243(field_5437, field_5436, field_5438);
        field_5439[0] = field_5438[0];
        field_5439[1] = field_5438[2];
        let var1 = Math.acos(
            vec2.length(field_5439) / (vec3.length as ((arg0: typeof field_5438) => number) & typeof vec3.length)(field_5438)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_5438[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1605(var1) % AngleUtils_.field_1562) >> AngleUtils_.field_1563;
        let var2 = Math.acos(field_5438[2] / vec2.length(field_5439));
        if (var2 === null) {
            var2 = 0;
        } else if (field_5438[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1605(var2) % AngleUtils_.field_1562) >> AngleUtils_.field_1563;
        return {
            field_1855: var1,
            field_1856: var2
        };
    }

    // 822 obf: bootstrap.bsn._cyb
    static method_1939(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1822(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
