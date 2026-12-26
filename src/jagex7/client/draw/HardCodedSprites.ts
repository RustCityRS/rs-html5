import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 789 obf: bootstrap.bjm.e
let method_4527: (arg0: number, arg1?: boolean) => { field_855: unknown; width: unknown; height: unknown }[] | null;

// 789 obf: bootstrap.bjm.h
let field_5250: {
    // 789 obf: bootstrap._bk
    js5ResourceProvider: {
        method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => number; method_1167: () => void };
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };
};
// 789 obf: bootstrap.bjm.b
const field_5251: Record<number, { field_855: unknown; width: unknown; height: unknown }[]> = {};
// 789 obf: bootstrap.bjm.f
const field_5252 = {
    // 789 obf: bootstrap.bjm._vvy
    field_1499: {
        field_1509: 'p11_full',
        field_480: -1
    },
    // 789 obf: bootstrap.bjm._vwa
    field_1500: {
        field_1509: 'p12_full',
        field_480: -1
    },
    // 789 obf: bootstrap.bjm._vwb
    field_1501: {
        field_1509: 'b12_full',
        field_480: -1
    },
    // 789 obf: bootstrap.bjm._vwd
    field_1502: {
        field_1509: 'compass',
        field_480: -1
    },
    // 789 obf: bootstrap.bjm._vwf
    field_1503: {
        field_1509: 'mapflag',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm._vwh
    field_1504: {
        field_1509: 'mapdots',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm.otherLevel
    otherLevel: {
        field_1509: 'otherlevel',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm._nrs
    method_373: {
        field_1509: 'cross',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm._vwi
    field_1505: {
        field_1509: 'name_icons',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm._vwk
    field_1506: {
        field_1509: 'hint_headicons',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm._vwm
    field_1507: {
        field_1509: 'hint_mapmarkers',
        field_480: -1,
        field_324: null
    },
    // 789 obf: bootstrap.bjm._vwn
    field_1508: {
        field_1509: 'hint_mapedge',
        field_480: -1,
        field_324: null
    }
};
// 789 obf: bootstrap.bjm.d
// 789 obf: bootstrap.bjm
export class HardCodedSprites {
    // 789 obf: bootstrap.bjm.g
    static #field_5253 = false;

    // 789 obf: bootstrap.bjm.c
    static #method_4528(): void {
        for (const var1 in field_5252) {
            const var2 = (field_5252 as typeof field_5252 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_324: unknown }).field_324 !== undefined && (var2 as typeof var2 & { field_324: unknown }).field_324 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_324: { length: number } }).field_324.length; var3++) {
                    (var2 as typeof var2 & { field_324: { field_855: { method_135: () => void } }[] }).field_324[
                        var3
                    ].field_855.method_135();
                }
                (var2 as typeof var2 & { field_324: unknown }).field_324 = null;
            }
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.bjm._vwp
    static readonly field_1498: {
        field_1499: unknown;
        field_1500: unknown;
        field_1501: unknown;
        field_1502: unknown;
        field_1503: unknown;
        field_1504: unknown;
        otherLevel: unknown;
        method_373: unknown;
        field_1505: unknown;
        field_1506: unknown;
        field_1507: unknown;
        field_1508: unknown;
    } = field_5252;

    // 789 obf: bootstrap.bjm._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: {
            method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => number; method_1167: () => void };
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        };
    }): void {
        field_5250 = arg0;
        RGBAImage.method_262(HardCodedSprites.#method_4528);
    }

    // 789 obf: bootstrap.bjm._it
    static mainDraw(): void {
        if (HardCodedSprites.#field_5253) {
            return;
        }
        HardCodedSprites.#field_5253 = true;
        const var1 = field_5250.js5ResourceProvider.method_131(Js5Archive.JS5_SPRITES);
        for (const var2 in field_5252) {
            const var3 = (field_5252 as typeof field_5252 & Record<string, unknown>)[var2];
            if (var3 !== undefined && (var3 as typeof var3 & { field_480: number }).field_480 === -1) {
                if (var1 === null) {
                    HardCodedSprites.#field_5253 = false;
                } else {
                    (var3 as typeof var3 & { field_480: number }).field_480 = var1.method_1165(
                        (var3 as typeof var3 & { field_1509: unknown }).field_1509
                    );
                }
            }
        }
        if (HardCodedSprites.#field_5253) {
            var1.method_1167();
        }
    }

    // 789 obf: bootstrap.bjm._vwq
    static method_1481(arg0: {
        // 789 obf: bootstrap._pgi
        field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
        // 789 obf: bootstrap._ca
        field_480: number;
    }): { field_855: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_324 !== null) {
            return arg0.field_324;
        }
        if (!HardCodedSprites.#field_5253) {
            return null;
        }
        arg0.field_324 = method_4527(arg0.field_480);
        return arg0.field_324;
    }

    // 789 obf: bootstrap.bjm._vwr
    static method_1482(arg0: number, arg1?: boolean): { field_855: unknown; width: unknown; height: unknown }[] | null {
        if (arg1 === true && field_5251[arg0] !== undefined) {
            return field_5251[arg0];
        }
        const var1 = field_5250.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1315 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_231(var1 as Packet);
        const var3 = new Array<{ field_855: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_855: RGBAImage.method_258(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        if (arg1 === true) {
            field_5251[arg0] = var3;
        }
        return var3;
    }
}
// 789 obf: bootstrap.bjm.e
method_4527 = HardCodedSprites.method_1482;
