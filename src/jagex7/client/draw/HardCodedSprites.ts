import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 780 obf: bootstrap.dn.h
let method_4498: (arg0: unknown) => { field_465: unknown; width: unknown; height: unknown }[] | null;

// 780 obf: bootstrap.dn.b
let field_5553: {
    // 780 obf: bootstrap._bo
    js5ResourceProvider: {
        method_537: (arg0: unknown) => { method_497: (arg0: unknown) => number; method_499: () => void };
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };
};
// 780 obf: bootstrap.dn.a
const field_5554 = {
    // 780 obf: bootstrap.dn._vhc
    field_3033: {
        field_3045: 'p11_full',
        field_327: -1
    },
    // 780 obf: bootstrap.dn._vhg
    field_3034: {
        field_3045: 'p12_full',
        field_327: -1
    },
    // 780 obf: bootstrap.dn._vhh
    field_3035: {
        field_3045: 'b12_full',
        field_327: -1
    },
    // 780 obf: bootstrap.dn._vhj
    field_3036: {
        field_3045: 'compass',
        field_327: -1
    },
    // 780 obf: bootstrap.dn._vhk
    field_3037: {
        field_3045: 'mapflag',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vhl
    field_3038: {
        field_3045: 'mapdots',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn.otherLevel
    otherLevel: {
        field_3045: 'otherlevel',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._nks
    method_26: {
        field_3045: 'cross',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vhn
    field_3039: {
        field_3045: 'name_icons',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vho
    field_3040: {
        field_3045: 'headicons_pk',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vhp
    field_3041: {
        field_3045: 'headicons_prayer',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vhr
    field_3042: {
        field_3045: 'hint_headicons',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vht
    field_3043: {
        field_3045: 'hint_mapmarkers',
        field_327: -1,
        field_1060: null
    },
    // 780 obf: bootstrap.dn._vhv
    field_3044: {
        field_3045: 'hint_mapedge',
        field_327: -1,
        field_1060: null
    }
};
// 780 obf: bootstrap.dn.c
// 780 obf: bootstrap.dn
export class HardCodedSprites {
    // 780 obf: bootstrap.dn.e
    static #field_5555 = false;

    // 780 obf: bootstrap.dn.f
    static #method_4499(): void {
        for (const var1 in field_5554) {
            const var2 = (field_5554 as typeof field_5554 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_1060: unknown }).field_1060 !== undefined && (var2 as typeof var2 & { field_1060: unknown }).field_1060 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_1060: { length: number } }).field_1060.length; var3++) {
                    (var2 as typeof var2 & { field_1060: { field_465: { method_607: () => void } }[] }).field_1060[
                        var3
                    ].field_465.method_607();
                }
                (var2 as typeof var2 & { field_1060: unknown }).field_1060 = null;
            }
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.dn._vhw
    static readonly field_3032: {
        field_3033: unknown;
        field_3034: unknown;
        field_3035: unknown;
        field_3036: unknown;
        field_3037: unknown;
        field_3038: unknown;
        otherLevel: unknown;
        method_26: unknown;
        field_3039: unknown;
        field_3040: unknown;
        field_3041: unknown;
        field_3042: unknown;
        field_3043: unknown;
        field_3044: unknown;
    } = field_5554;

    // 780 obf: bootstrap.dn._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: {
            method_537: (arg0: unknown) => { method_497: (arg0: unknown) => number; method_499: () => void };
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        };
    }): void {
        field_5553 = arg0;
        RGBAImage.method_929(HardCodedSprites.#method_4499);
    }

    // 780 obf: bootstrap.dn._ij
    static mainDraw(): void {
        if (HardCodedSprites.#field_5555) {
            return;
        }
        HardCodedSprites.#field_5555 = true;
        const var1 = field_5553.js5ResourceProvider.method_537(Js5Archive.JS5_SPRITES);
        for (const var2 in field_5554) {
            const var3 = (field_5554 as typeof field_5554 & Record<string, unknown>)[var2];
            if (var3 !== undefined && (var3 as typeof var3 & { field_327: number }).field_327 === -1) {
                if (var1 === null) {
                    HardCodedSprites.#field_5555 = false;
                } else {
                    (var3 as typeof var3 & { field_327: number }).field_327 = var1.method_497(
                        (var3 as typeof var3 & { field_3045: unknown }).field_3045
                    );
                }
            }
        }
        if (HardCodedSprites.#field_5555) {
            var1.method_499();
        }
    }

    // 780 obf: bootstrap.dn._vhx
    static method_2586(arg0: {
        // 780 obf: bootstrap._ozi
        field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
        // 780 obf: bootstrap._cd
        field_327: unknown;
    }): { field_465: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_1060 !== null) {
            return arg0.field_1060;
        }
        if (!HardCodedSprites.#field_5555) {
            return null;
        }
        arg0.field_1060 = method_4498(arg0.field_327);
        return arg0.field_1060;
    }

    // 780 obf: bootstrap.dn._vhz
    static method_2587(arg0: unknown): { field_465: unknown; width: unknown; height: unknown }[] | null {
        const var1 = field_5553.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1489 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_699(var1 as Packet);
        const var3 = new Array<{ field_465: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_465: RGBAImage.method_925(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        return var3;
    }
}
// 780 obf: bootstrap.dn.h
method_4498 = HardCodedSprites.method_2587;
