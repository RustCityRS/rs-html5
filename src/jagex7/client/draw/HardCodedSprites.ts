import type { Client } from '../../../Client';
import type { Packet } from '../../bytepacking/Packet';
import type { class_79 } from '../../unidentified/class_79';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 855 obf: bootstrap.jv.b
let method_4448: (arg0: number, arg1?: boolean) => { field_1323: unknown; width: unknown; height: unknown }[] | null;

// 855 obf: bootstrap.jv.i
let field_5170: typeof Client;
// 855 obf: bootstrap.jv.e
const field_5171: Record<number, { field_1323: unknown; width: unknown; height: unknown }[]> = {};
// 855 obf: bootstrap.jv.d
const field_5172 = {
    // 855 obf: bootstrap.jv._wzo
    field_1325: { field_330: -1 },
    // 855 obf: bootstrap.jv._wzp
    field_1326: { field_330: -1 },
    // 855 obf: bootstrap.jv._wzr
    field_1327: { field_330: -1 },
    // 855 obf: bootstrap.jv._wzt
    field_1328: { field_330: -1 },
    // 855 obf: bootstrap.jv._wzu
    field_1329: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv._wzv
    field_1330: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv.otherLevel
    otherLevel: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv._ofi
    method_328: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv._wzx
    field_1331: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv._wzz
    field_1332: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv._xaa
    field_1333: {
        field_330: -1,
        field_149: null
    },
    // 855 obf: bootstrap.jv._xac
    field_1334: {
        field_330: -1,
        field_149: null
    }
};
// 855 obf: bootstrap.jv.h
// 855 obf: bootstrap.jv
export class HardCodedSprites {
    // 855 obf: bootstrap.jv.j
    static #field_5173 = false;

    // 855 obf: bootstrap.jv.g
    static #method_4449(): void {
        for (const var1 in field_5172) {
            const var2 = (field_5172 as typeof field_5172 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_149: unknown }).field_149 !== undefined && (var2 as typeof var2 & { field_149: unknown }).field_149 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_149: { length: number } }).field_149.length; var3++) {
                    (var2 as typeof var2 & { field_149: { field_1323: { method_93: () => void } }[] }).field_149[
                        var3
                    ].field_1323.method_93();
                }
                (var2 as typeof var2 & { field_149: unknown }).field_149 = null;
            }
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.jv._xad
    static readonly field_1324: {
        field_1325: { field_330: number };
        field_1326: { field_330: number };
        field_1327: { field_330: number };
        field_1328: { field_330: number };
        field_1329: { field_330: number };
        field_1330: { field_330: number };
        otherLevel: { field_330: number };
        method_328: { field_330: number };
        field_1331: { field_330: number };
        field_1332: { field_330: number };
        field_1333: { field_330: number };
        field_1334: { field_330: number };
    } = field_5172;

    // 855 obf: bootstrap.jv._bg
    static method_1(arg0: typeof Client): void {
        field_5170 = arg0;
        RGBAImage.method_217(HardCodedSprites.#method_4449);
    }

    // 855 obf: bootstrap.jv._iu
    static mainDraw(): void {
        if (HardCodedSprites.#field_5173) {
            return;
        }
        const var1 = field_5170.field_1322.getGraphicsDefaults();
        if (var1 === null) {
            return;
        }
        field_5172.field_1325.field_330 = var1.method_1113();
        field_5172.field_1326.field_330 = var1.method_1114();
        field_5172.field_1327.field_330 = var1.method_1115();
        field_5172.field_1328.field_330 = var1.method_1116();
        field_5172.field_1329.field_330 = var1.method_1117();
        field_5172.field_1330.field_330 = var1.method_1118();
        field_5172.otherLevel.field_330 = var1.method_1119();
        field_5172.method_328.field_330 = var1.method_1120();
        field_5172.field_1331.field_330 = var1.method_1121();
        field_5172.field_1332.field_330 = var1.method_1122();
        field_5172.field_1333.field_330 = var1.method_1123();
        field_5172.field_1334.field_330 = var1.method_1124();
        HardCodedSprites.#field_5173 = true;
    }

    // 855 obf: bootstrap.jv._xae
    static method_1125(arg0: {
        // 855 obf: bootstrap._pxi
        field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
        // 855 obf: bootstrap._cb
        field_330: number;
    }): { field_1323: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_149 !== null) {
            return arg0.field_149;
        }
        if (!HardCodedSprites.#field_5173) {
            return null;
        }
        arg0.field_149 = method_4448(arg0.field_330);
        return arg0.field_149;
    }

    // 855 obf: bootstrap.jv._xag
    static method_1126(arg0: number, arg1?: boolean): { field_1323: unknown; width: unknown; height: unknown }[] | null {
        if (arg1 === true && field_5171[arg0] !== undefined) {
            return field_5171[arg0];
        }
        const var1 = field_5170.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1706 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_143(var1);
        const var3 = new Array<{ field_1323: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_1323: RGBAImage.method_213(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        if (arg1 === true) {
            field_5171[arg0] = var3;
        }
        return var3;
    }
}
// 855 obf: bootstrap.jv.b
method_4448 = HardCodedSprites.method_1126;
