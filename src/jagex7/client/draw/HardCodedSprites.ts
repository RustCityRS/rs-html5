import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 831 obf: bootstrap.bgj.g
let method_4654: (arg0: number, arg1?: boolean) => { field_1838: unknown; width: unknown; height: unknown }[] | null;

// 831 obf: bootstrap.bgj.e
let field_5524: {
    // 831 obf: bootstrap._bi
    js5ResourceProvider: {
        method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => number; method_1254: () => void };
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };
};
// 831 obf: bootstrap.bgj.b
const field_5525: Record<number, { field_1838: unknown; width: unknown; height: unknown }[]> = {};
// 831 obf: bootstrap.bgj.i
const field_5526 = {
    // 831 obf: bootstrap.bgj._wwb
    field_2180: {
        field_2190: 'p11_full',
        field_1267: -1
    },
    // 831 obf: bootstrap.bgj._wwe
    field_2181: {
        field_2190: 'p12_full',
        field_1267: -1
    },
    // 831 obf: bootstrap.bgj._wwf
    field_2182: {
        field_2190: 'b12_full',
        field_1267: -1
    },
    // 831 obf: bootstrap.bgj._wwg
    field_2183: {
        field_2190: 'compass',
        field_1267: -1
    },
    // 831 obf: bootstrap.bgj._wwh
    field_2184: {
        field_2190: 'mapflag',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj._wwi
    field_2185: {
        field_2190: 'mapdots',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj.otherLevel
    otherLevel: {
        field_2190: 'otherlevel',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj._ofk
    method_187: {
        field_2190: 'cross',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj._wwj
    field_2186: {
        field_2190: 'name_icons',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj._wwl
    field_2187: {
        field_2190: 'hint_headicons',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj._wwm
    field_2188: {
        field_2190: 'hint_mapmarkers',
        field_1267: -1,
        field_1263: null
    },
    // 831 obf: bootstrap.bgj._wwn
    field_2189: {
        field_2190: 'hint_mapedge',
        field_1267: -1,
        field_1263: null
    }
};
// 831 obf: bootstrap.bgj.d
// 831 obf: bootstrap.bgj
export class HardCodedSprites {
    // 831 obf: bootstrap.bgj.h
    static #field_5527 = false;

    // 831 obf: bootstrap.bgj.c
    static #method_4655(): void {
        for (const var1 in field_5526) {
            const var2 = (field_5526 as typeof field_5526 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_1263: unknown }).field_1263 !== undefined && (var2 as typeof var2 & { field_1263: unknown }).field_1263 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_1263: { length: number } }).field_1263.length; var3++) {
                    (var2 as typeof var2 & { field_1263: { field_1838: { method_420: () => void } }[] }).field_1263[
                        var3
                    ].field_1838.method_420();
                }
                (var2 as typeof var2 & { field_1263: unknown }).field_1263 = null;
            }
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.bgj._wwo
    static readonly field_2179: {
        field_2180: unknown;
        field_2181: unknown;
        field_2182: unknown;
        field_2183: unknown;
        field_2184: unknown;
        field_2185: unknown;
        otherLevel: unknown;
        method_187: unknown;
        field_2186: unknown;
        field_2187: unknown;
        field_2188: unknown;
        field_2189: unknown;
    } = field_5526;

    // 831 obf: bootstrap.bgj._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: {
            method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => number; method_1254: () => void };
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        };
    }): void {
        field_5524 = arg0;
        RGBAImage.method_811(HardCodedSprites.#method_4655);
    }

    // 831 obf: bootstrap.bgj._iv
    static mainDraw(): void {
        if (HardCodedSprites.#field_5527) {
            return;
        }
        HardCodedSprites.#field_5527 = true;
        const var1 = field_5524.js5ResourceProvider.method_669(Js5Archive.JS5_SPRITES);
        for (const var2 in field_5526) {
            const var3 = (field_5526 as typeof field_5526 & Record<string, unknown>)[var2];
            if (var3 !== undefined && (var3 as typeof var3 & { field_1267: number }).field_1267 === -1) {
                if (var1 === null) {
                    HardCodedSprites.#field_5527 = false;
                } else {
                    (var3 as typeof var3 & { field_1267: number }).field_1267 = var1.method_1252(
                        (var3 as typeof var3 & { field_2190: unknown }).field_2190
                    );
                }
            }
        }
        if (HardCodedSprites.#field_5527) {
            var1.method_1254();
        }
    }

    // 831 obf: bootstrap.bgj._wwq
    static method_1700(arg0: {
        // 831 obf: bootstrap._pvl
        field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
        // 831 obf: bootstrap._bz
        field_1267: number;
    }): { field_1838: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_1263 !== null) {
            return arg0.field_1263;
        }
        if (!HardCodedSprites.#field_5527) {
            return null;
        }
        arg0.field_1263 = method_4654(arg0.field_1267);
        return arg0.field_1263;
    }

    // 831 obf: bootstrap.bgj._wwr
    static method_1701(arg0: number, arg1?: boolean): { field_1838: unknown; width: unknown; height: unknown }[] | null {
        if (arg1 === true && field_5525[arg0] !== undefined) {
            return field_5525[arg0];
        }
        const var1 = field_5524.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('898 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_477(var1 as Packet);
        const var3 = new Array<{ field_1838: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_1838: RGBAImage.method_807(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        if (arg1 === true) {
            field_5525[arg0] = var3;
        }
        return var3;
    }
}
// 831 obf: bootstrap.bgj.g
method_4654 = HardCodedSprites.method_1701;
