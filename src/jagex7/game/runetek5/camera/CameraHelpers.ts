import { MapConstants } from '../../../constants/MapConstants';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { Entity } from '../scene/Entity';

// 783 obf: bootstrap.kp.d
const field_5108 = [1, 0, 0];
// 783 obf: bootstrap.kp.a
const field_5109 = [0, 1, 0];
// 783 obf: bootstrap.kp.g
const field_5110 = [0, 0, 1];
// 783 obf: bootstrap.kp.f
const field_5111 = quat4.create();
// 783 obf: bootstrap.kp.e
const field_5112 = vec3.create();
// 783 obf: bootstrap.kp.b
const field_5113 = vec2.create();

// 783 obf: bootstrap.kp._cvx
const field_1683 = 90;

// 783 obf: bootstrap.kp.c
// 783 obf: bootstrap.kp
export class CameraHelpers {
    private constructor() {}

    // 783 obf: bootstrap.kp._cvp
    static readonly field_1677: number = 128;

    // 783 obf: bootstrap.kp._cvr
    static readonly field_1678: number = 384;

    // 783 obf: bootstrap.kp._cvs
    static readonly field_1679: number = Math.PI / 8;

    // 783 obf: bootstrap.kp._cvu
    static readonly field_1680: number = (3 * Math.PI) / 8;

    // 783 obf: bootstrap.kp._cvv
    static readonly field_1681: number = 334;

    // 783 obf: bootstrap.kp._cvw
    static readonly field_1682: number = 512 / 334;

    // 783 obf: bootstrap.kp._cvx
    static readonly field_1683: number = field_1683;

    // 783 obf: bootstrap.kp._cvz
    static readonly field_1684: number = field_1683;

    // 783 obf: bootstrap.kp._cwa
    static readonly field_1685: number = 2400;

    // 783 obf: bootstrap.kp._cwb
    static readonly field_1686: number = 100;

    // 783 obf: bootstrap.kp._cwd
    static readonly field_1687: number = MapConstants.field_1586 / 2;

    // 783 obf: bootstrap.kp._cwe
    static readonly field_1688: number = 256;

    // 783 obf: bootstrap.kp._cwg
    static method_1675(arg0: number, arg1: number, arg2: number, arg3: number[] | Float32Array<ArrayBufferLike>): undefined {
        arg0 = AngleConversion.method_1327(arg0);
        arg1 = AngleConversion.method_1327(arg1);
        arg2 = AngleConversion.method_1327(arg2);
        quat4.method_626(field_5109, -arg1, arg3);
        quat4.method_594(arg3, field_5108, field_5112);
        quat4.method_626(field_5112, arg0, field_5111);

        quat4.method_598(field_5111, arg3, arg3);
        if (arg2 === 0) {
            return;
        }
        quat4.method_594(arg3, field_5110, field_5112);
        quat4.method_626(field_5112, arg2, field_5111);

        quat4.method_598(field_5111, arg3, arg3);
    }

    // 783 obf: bootstrap.kp._cwi
    static method_1676(arg0: number[] | Float32Array<ArrayBufferLike>): { field_1689: number; field_1690: number } {
        quat4.set(arg0, field_5111);
        quat4.method_594(field_5111, field_5110, field_5112);
        field_5113[0] = field_5112[0];
        field_5113[1] = field_5112[2];
        let var1 = Math.acos(
            vec2.length(field_5113) / (vec3.length as ((arg0: typeof field_5112) => number) & typeof vec3.length)(field_5112)
        );
        if (var1 === null) {
            var1 = 0;
        } else if (field_5112[1] > 0) {
            var1 = -var1;
        }

        var1 = (AngleConversion.method_1328(var1) % AngleUtils_.field_1420) >> AngleUtils_.field_1421;
        let var2 = Math.acos(field_5112[2] / vec2.length(field_5113));
        if (var2 === null) {
            var2 = 0;
        } else if (field_5112[0] > 0) {
            var2 = Math.PI - var2 + Math.PI;
        }

        var2 = (AngleConversion.method_1328(var2) % AngleUtils_.field_1420) >> AngleUtils_.field_1421;
        return {
            field_1689: var1,
            field_1690: var2
        };
    }

    // 783 obf: bootstrap.kp._cwn
    static method_1677(arg0: number, arg1: number, arg2: number, arg3: unknown): Entity {
        const var1 = new GraphNode();
        var1.method_1448(new Float32Array([arg0, arg2, arg1]));
        return new Entity(var1, null, arg3, -1, 0);
    }
}
