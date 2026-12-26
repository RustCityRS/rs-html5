import type { Client } from '../../../Client';
import type { Packet } from '../../bytepacking/Packet';
import type { class_22 } from '../../unidentified/class_22';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 854 obf: bootstrap.bim.i
let method_4665: (arg0: number, arg1?: boolean) => { field_1378: unknown; width: unknown; height: unknown }[] | null;

// 854 obf: bootstrap.bim.g
let field_5745: typeof Client;
// 854 obf: bootstrap.bim.b
const field_5746: Record<number, { field_1378: unknown; width: unknown; height: unknown }[]> = {};
// 854 obf: bootstrap.bim.j
const field_5747 = {
    // 854 obf: bootstrap.bim._wzt
    field_2331: { field_587: -1 },
    // 854 obf: bootstrap.bim._wzv
    field_2332: { field_587: -1 },
    // 854 obf: bootstrap.bim._wzw
    field_2333: { field_587: -1 },
    // 854 obf: bootstrap.bim._wzx
    field_2334: { field_587: -1 },
    // 854 obf: bootstrap.bim._wzz
    field_2335: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim._xab
    field_2336: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim.otherLevel
    otherLevel: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim._oex
    method_26: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim._xad
    field_2337: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim._xaf
    field_2338: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim._xag
    field_2339: {
        field_587: -1,
        field_696: null
    },
    // 854 obf: bootstrap.bim._xah
    field_2340: {
        field_587: -1,
        field_696: null
    }
};
// 854 obf: bootstrap.bim.e
// 854 obf: bootstrap.bim
export class HardCodedSprites {
    // 854 obf: bootstrap.bim.h
    static #field_5748 = false;

    // 854 obf: bootstrap.bim.d
    static #method_4666(): void {
        for (const var1 in field_5747) {
            const var2 = (field_5747 as typeof field_5747 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_696: unknown }).field_696 !== undefined && (var2 as typeof var2 & { field_696: unknown }).field_696 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_696: { length: number } }).field_696.length; var3++) {
                    (var2 as typeof var2 & { field_696: { field_1378: { method_302: () => void } }[] }).field_696[
                        var3
                    ].field_1378.method_302();
                }
                (var2 as typeof var2 & { field_696: unknown }).field_696 = null;
            }
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.bim._xaj
    static readonly field_2330: {
        field_2331: { field_587: number };
        field_2332: { field_587: number };
        field_2333: { field_587: number };
        field_2334: { field_587: number };
        field_2335: { field_587: number };
        field_2336: { field_587: number };
        otherLevel: { field_587: number };
        method_26: { field_587: number };
        field_2337: { field_587: number };
        field_2338: { field_587: number };
        field_2339: { field_587: number };
        field_2340: { field_587: number };
    } = field_5747;

    // 854 obf: bootstrap.bim._bg
    static method_1(arg0: typeof Client): void {
        field_5745 = arg0;
        RGBAImage.method_583(HardCodedSprites.#method_4666);
    }

    // 854 obf: bootstrap.bim._jg
    static mainDraw(): void {
        if (HardCodedSprites.#field_5748) {
            return;
        }
        const var1 = field_5745.field_2329.getGraphicsDefaults();
        if (var1 === null) {
            return;
        }
        field_5747.field_2331.field_587 = var1.method_2093();
        field_5747.field_2332.field_587 = var1.method_2094();
        field_5747.field_2333.field_587 = var1.method_2095();
        field_5747.field_2334.field_587 = var1.method_2096();
        field_5747.field_2335.field_587 = var1.method_2097();
        field_5747.field_2336.field_587 = var1.method_2098();
        field_5747.otherLevel.field_587 = var1.method_2099();
        field_5747.method_26.field_587 = var1.method_2100();
        field_5747.field_2337.field_587 = var1.method_2101();
        field_5747.field_2338.field_587 = var1.method_2102();
        field_5747.field_2339.field_587 = var1.method_2103();
        field_5747.field_2340.field_587 = var1.method_2104();
        HardCodedSprites.#field_5748 = true;
    }

    // 854 obf: bootstrap.bim._xak
    static method_2105(arg0: {
        // 854 obf: bootstrap._pww
        field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
        // 854 obf: bootstrap._by
        field_587: number;
    }): { field_1378: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_696 !== null) {
            return arg0.field_696;
        }
        if (!HardCodedSprites.#field_5748) {
            return null;
        }
        arg0.field_696 = method_4665(arg0.field_587);
        return arg0.field_696;
    }

    // 854 obf: bootstrap.bim._xal
    static method_2106(arg0: number, arg1?: boolean): { field_1378: unknown; width: unknown; height: unknown }[] | null {
        if (arg1 === true && field_5746[arg0] !== undefined) {
            return field_5746[arg0];
        }
        const var1 = field_5745.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1915 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_569(var1);
        const var3 = new Array<{ field_1378: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_1378: RGBAImage.method_580(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        if (arg1 === true) {
            field_5746[arg0] = var3;
        }
        return var3;
    }
}
// 854 obf: bootstrap.bim.i
method_4665 = HardCodedSprites.method_2106;
