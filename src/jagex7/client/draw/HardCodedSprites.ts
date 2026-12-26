import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 822 obf: bootstrap.qt.g
let method_4671: (arg0: number, arg1?: boolean) => { field_837: unknown; width: unknown; height: unknown }[] | null;

// 822 obf: bootstrap.qt.h
let field_5424: {
    // 822 obf: bootstrap._bj
    js5ResourceProvider: {
        method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => number; method_1447: () => void };
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };
};
// 822 obf: bootstrap.qt.b
const field_5425: Record<number, { field_837: unknown; width: unknown; height: unknown }[]> = {};
// 822 obf: bootstrap.qt.j
const field_5426 = {
    // 822 obf: bootstrap.qt._wmi
    field_1747: {
        field_1757: 'p11_full',
        field_614: -1
    },
    // 822 obf: bootstrap.qt._wmm
    field_1748: {
        field_1757: 'p12_full',
        field_614: -1
    },
    // 822 obf: bootstrap.qt._wmn
    field_1749: {
        field_1757: 'b12_full',
        field_614: -1
    },
    // 822 obf: bootstrap.qt._wmo
    field_1750: {
        field_1757: 'compass',
        field_614: -1
    },
    // 822 obf: bootstrap.qt._wmp
    field_1751: {
        field_1757: 'mapflag',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt._wmq
    field_1752: {
        field_1757: 'mapdots',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt.otherLevel
    otherLevel: {
        field_1757: 'otherlevel',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt._nzl
    method_229: {
        field_1757: 'cross',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt._wms
    field_1753: {
        field_1757: 'name_icons',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt._wmu
    field_1754: {
        field_1757: 'hint_headicons',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt._wmv
    field_1755: {
        field_1757: 'hint_mapmarkers',
        field_614: -1,
        field_548: null
    },
    // 822 obf: bootstrap.qt._wmw
    field_1756: {
        field_1757: 'hint_mapedge',
        field_614: -1,
        field_548: null
    }
};
// 822 obf: bootstrap.qt.e
// 822 obf: bootstrap.qt
export class HardCodedSprites {
    // 822 obf: bootstrap.qt.i
    static #field_5427 = false;

    // 822 obf: bootstrap.qt.d
    static #method_4672(): void {
        for (const var1 in field_5426) {
            const var2 = (field_5426 as typeof field_5426 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_548: unknown }).field_548 !== undefined && (var2 as typeof var2 & { field_548: unknown }).field_548 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_548: { length: number } }).field_548.length; var3++) {
                    (var2 as typeof var2 & { field_548: { field_837: { method_150: () => void } }[] }).field_548[
                        var3
                    ].field_837.method_150();
                }
                (var2 as typeof var2 & { field_548: unknown }).field_548 = null;
            }
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.qt._wmy
    static readonly field_1746: {
        field_1747: unknown;
        field_1748: unknown;
        field_1749: unknown;
        field_1750: unknown;
        field_1751: unknown;
        field_1752: unknown;
        otherLevel: unknown;
        method_229: unknown;
        field_1753: unknown;
        field_1754: unknown;
        field_1755: unknown;
        field_1756: unknown;
    } = field_5426;

    // 822 obf: bootstrap.qt._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: {
            method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => number; method_1447: () => void };
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        };
    }): void {
        field_5424 = arg0;
        RGBAImage.method_566(HardCodedSprites.#method_4672);
    }

    // 822 obf: bootstrap.qt._jf
    static mainDraw(): void {
        if (HardCodedSprites.#field_5427) {
            return;
        }
        HardCodedSprites.#field_5427 = true;
        const var1 = field_5424.js5ResourceProvider.method_146(Js5Archive.JS5_SPRITES);
        for (const var2 in field_5426) {
            const var3 = (field_5426 as typeof field_5426 & Record<string, unknown>)[var2];
            if (var3 !== undefined && (var3 as typeof var3 & { field_614: number }).field_614 === -1) {
                if (var1 === null) {
                    HardCodedSprites.#field_5427 = false;
                } else {
                    (var3 as typeof var3 & { field_614: number }).field_614 = var1.method_1055(
                        (var3 as typeof var3 & { field_1757: unknown }).field_1757
                    );
                }
            }
        }
        if (HardCodedSprites.#field_5427) {
            var1.method_1447();
        }
    }

    // 822 obf: bootstrap.qt._wna
    static method_1834(arg0: {
        // 822 obf: bootstrap._pog
        field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
        // 822 obf: bootstrap._by
        field_614: number;
    }): { field_837: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_548 !== null) {
            return arg0.field_548;
        }
        if (!HardCodedSprites.#field_5427) {
            return null;
        }
        arg0.field_548 = method_4671(arg0.field_614);
        return arg0.field_548;
    }

    // 822 obf: bootstrap.qt._wnc
    static method_1835(arg0: number, arg1?: boolean): { field_837: unknown; width: unknown; height: unknown }[] | null {
        if (arg1 === true && field_5425[arg0] !== undefined) {
            return field_5425[arg0];
        }
        const var1 = field_5424.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1635 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_494(var1 as Packet);
        const var3 = new Array<{ field_837: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_837: RGBAImage.method_563(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        if (arg1 === true) {
            field_5425[arg0] = var3;
        }
        return var3;
    }
}
// 822 obf: bootstrap.qt.g
method_4671 = HardCodedSprites.method_1835;
