import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 783 obf: bootstrap.bmp.f
let method_4468: (arg0: unknown) => { field_970: unknown; width: unknown; height: unknown }[] | null;

// 783 obf: bootstrap.bmp.c
let field_5480: {
    // 783 obf: bootstrap._bi
    js5ResourceProvider: {
        method_309: (arg0: unknown) => { method_572: (arg0: unknown) => number; method_574: () => void };
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };
};
// 783 obf: bootstrap.bmp.a
const field_5481 = {
    // 783 obf: bootstrap.bmp._vim
    field_2636: {
        field_2648: 'p11_full',
        field_634: -1
    },
    // 783 obf: bootstrap.bmp._vip
    field_2637: {
        field_2648: 'p12_full',
        field_634: -1
    },
    // 783 obf: bootstrap.bmp._viq
    field_2638: {
        field_2648: 'b12_full',
        field_634: -1
    },
    // 783 obf: bootstrap.bmp._vir
    field_2639: {
        field_2648: 'compass',
        field_634: -1
    },
    // 783 obf: bootstrap.bmp._vis
    field_2640: {
        field_2648: 'mapflag',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._viu
    field_2641: {
        field_2648: 'mapdots',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp.otherLevel
    otherLevel: {
        field_2648: 'otherlevel',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._nkj
    method_600: {
        field_2648: 'cross',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._viw
    field_2642: {
        field_2648: 'name_icons',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._vix
    field_2643: {
        field_2648: 'headicons_pk',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._viz
    field_2644: {
        field_2648: 'headicons_prayer',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._vja
    field_2645: {
        field_2648: 'hint_headicons',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._vjc
    field_2646: {
        field_2648: 'hint_mapmarkers',
        field_634: -1,
        field_948: null
    },
    // 783 obf: bootstrap.bmp._vje
    field_2647: {
        field_2648: 'hint_mapedge',
        field_634: -1,
        field_948: null
    }
};
// 783 obf: bootstrap.bmp.d
// 783 obf: bootstrap.bmp
export class HardCodedSprites {
    // 783 obf: bootstrap.bmp.e
    static #field_5482 = false;

    // 783 obf: bootstrap.bmp.g
    static #method_4469(): void {
        for (const var1 in field_5481) {
            const var2 = (field_5481 as typeof field_5481 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_948: unknown }).field_948 !== undefined && (var2 as typeof var2 & { field_948: unknown }).field_948 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_948: { length: number } }).field_948.length; var3++) {
                    (var2 as typeof var2 & { field_948: { field_970: { method_68: () => void } }[] }).field_948[var3].field_970.method_68();
                }
                (var2 as typeof var2 & { field_948: unknown }).field_948 = null;
            }
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.bmp._vjg
    static readonly field_2635: {
        field_2636: unknown;
        field_2637: unknown;
        field_2638: unknown;
        field_2639: unknown;
        field_2640: unknown;
        field_2641: unknown;
        otherLevel: unknown;
        method_600: unknown;
        field_2642: unknown;
        field_2643: unknown;
        field_2644: unknown;
        field_2645: unknown;
        field_2646: unknown;
        field_2647: unknown;
    } = field_5481;

    // 783 obf: bootstrap.bmp._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: {
            method_309: (arg0: unknown) => { method_572: (arg0: unknown) => number; method_574: () => void };
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        };
    }): void {
        field_5480 = arg0;
        RGBAImage.method_918(HardCodedSprites.#method_4469);
    }

    // 783 obf: bootstrap.bmp._io
    static mainDraw(): void {
        if (HardCodedSprites.#field_5482) {
            return;
        }
        HardCodedSprites.#field_5482 = true;
        const var1 = field_5480.js5ResourceProvider.method_309(Js5Archive.JS5_SPRITES);
        for (const var2 in field_5481) {
            const var3 = (field_5481 as typeof field_5481 & Record<string, unknown>)[var2];
            if (var3 !== undefined && (var3 as typeof var3 & { field_634: number }).field_634 === -1) {
                if (var1 === null) {
                    HardCodedSprites.#field_5482 = false;
                } else {
                    (var3 as typeof var3 & { field_634: number }).field_634 = var1.method_572(
                        (var3 as typeof var3 & { field_2648: unknown }).field_2648
                    );
                }
            }
        }
        if (HardCodedSprites.#field_5482) {
            var1.method_574();
        }
    }

    // 783 obf: bootstrap.bmp._vjh
    static method_2169(arg0: {
        // 783 obf: bootstrap._oyu
        field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
        // 783 obf: bootstrap._bx
        field_634: unknown;
    }): { field_970: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_948 !== null) {
            return arg0.field_948;
        }
        if (!HardCodedSprites.#field_5482) {
            return null;
        }
        arg0.field_948 = method_4468(arg0.field_634);
        return arg0.field_948;
    }

    // 783 obf: bootstrap.bmp._vji
    static method_2170(arg0: unknown): { field_970: unknown; width: unknown; height: unknown }[] | null {
        const var1 = field_5480.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1774 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.method_172(var1 as Packet);
        const var3 = new Array<{ field_970: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_970: RGBAImage.method_914(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        return var3;
    }
}
// 783 obf: bootstrap.bmp.f
method_4468 = HardCodedSprites.method_2170;
