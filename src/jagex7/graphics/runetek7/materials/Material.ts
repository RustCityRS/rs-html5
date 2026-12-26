import type { class_121 } from '../../../unidentified/class_121';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// Candidate method: _bg = init

// 855 obf: bootstrap.bw.c
const field_4245 = {
    // 855 obf: bootstrap.bw._czu
    field_58: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 855 obf: bootstrap.bw.size
    size: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._czw
    method_26: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._czx
    method_27: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._czy
    method_28: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._czz
    method_29: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._daa
    method_30: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dae
    field_59: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dag
    field_60: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dab
    field_61: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dac
    field_62: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbk
    field_63: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbl
    field_64: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._daw
    field_65: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dai
    field_66: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dak
    field_67: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lfr
    field_68: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dba
    field_69: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbc
    blendMode: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._cut
    alphaMode: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbe
    field_70: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbg
    field_71: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbi
    field_72: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lft
    field_73: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lfu
    field_74: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lfv
    field_75: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lfx
    field_76: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lfy
    field_77: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lga
    field_78: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lgc
    field_79: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lgd
    field_80: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dbz
    field_81: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._dby
    field_82: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 855 obf: bootstrap.bw._lge
    field_83: {
        type: BufferHeap.field_7,
        field_20: 0
    }
};
// 855 obf: bootstrap.bw.a
let field_4246: number | undefined = undefined;

// 855 obf: bootstrap.bw
export class Material {
    // 855 obf: bootstrap.bw._lgf
    readonly field_57: { field_3: number; field_26: number };

    // 855 obf: bootstrap.bw.<init>
    constructor(arg0?: class_121, arg1?: ArrayBuffer) {
        if (field_4246 === undefined) {
            field_4246 = (BufferHeap.method_4 as ((arg0: typeof field_4245) => number) & typeof BufferHeap.method_4)(field_4245);
        }
        if (arg0 !== undefined) {
            this.field_57 = BufferHeap.method_2(field_4246) as { field_3: number; field_26: number };
            (
                BufferHeap.method_5 as ((arg0: typeof field_4245, arg1: { field_3: number; field_26: number }) => void) &
                    typeof BufferHeap.method_5
            )(field_4245, this.field_57);
            this.method_1(arg0);
        } else if (arg1 !== undefined) {
            this.field_57 = BufferHeap.method_2(arg1.byteLength) as { field_3: number; field_26: number };
            (
                BufferHeap.field_18!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_57.field_3);
        } else {
            throw new Error('1215 ');
        }
    }

    // 855 obf: bootstrap.bw.set
    set(
        arg0: {
            type: typeof BufferHeap.field_6 | typeof BufferHeap.field_7 | typeof BufferHeap.field_4;

            // 855 obf: bootstrap._cvm
            field_15?: Int32Array | Uint32Array | Float32Array;
            // 855 obf: bootstrap._cwa
            field_3?: number;
        },
        arg1: number
    ): void {
        arg0.field_15![this.field_57.field_3 + arg0.field_3!] = arg1;
    }

    // 855 obf: bootstrap.bw.get
    get(arg0: {
        type: typeof BufferHeap.field_6 | typeof BufferHeap.field_7 | typeof BufferHeap.field_4;

        // 855 obf: bootstrap._cvm
        field_15?: Int32Array | Uint32Array | Float32Array;
        // 855 obf: bootstrap._cwa
        field_3?: number;
    }): number {
        return arg0.field_15![this.field_57.field_3 + arg0.field_3!];
    }

    // 855 obf: bootstrap.bw._bg
    method_1(arg0: class_121): void {
        this.set(field_4245.field_58, arg0.getID());
        this.set(field_4245.size, arg0.getSize());
        this.set(field_4245.method_26, arg0.method_31() ? 1 : 0);
        this.set(field_4245.method_27, arg0.method_32() ? 1 : 0);
        this.set(field_4245.method_28, arg0.method_33() ? 1 : 0);
        this.set(field_4245.method_29, arg0.method_34() ? 1 : 0);
        this.set(field_4245.method_30, arg0.method_35() ? 1 : 0);
        this.set(field_4245.field_59, arg0.method_36() / 64);
        this.set(field_4245.field_60, arg0.method_37() / 64);
        this.set(field_4245.field_61, arg0.method_38() ? 1 : 0);
        this.set(field_4245.field_62, arg0.method_39() ? 1 : 0);
        this.set(field_4245.field_63, arg0.method_40() ? 1 : 0);
        this.set(field_4245.field_64, arg0.method_41() ? 1 : 0);
        this.set(field_4245.field_65, arg0.method_42() ? 1 : 0);
        this.set(field_4245.field_66, arg0.method_43());
        this.set(field_4245.field_67, arg0.method_44());
        this.set(field_4245.field_68, ((arg0.method_45() & 0xffffff) << 8) | ((arg0.method_45() >> 24) & 255));
        this.set(field_4245.field_75, ((arg0.method_46() & 0xffffff) << 8) | ((arg0.method_46() >> 24) & 255));
        this.set(field_4245.field_76, ((arg0.method_47() & 0xffffff) << 8) | ((arg0.method_47() >> 24) & 255));
        this.set(field_4245.field_77, ((arg0.method_48() & 0xffffff) << 8) | ((arg0.method_48() >> 24) & 255));
        this.set(field_4245.field_78, ((arg0.method_49() & 0xffffff) << 8) | ((arg0.method_49() >> 24) & 255));
        this.set(field_4245.field_69, arg0.method_50());
        this.set(field_4245.blendMode, arg0.method_51());
        this.set(field_4245.alphaMode, arg0.method_52());
        this.set(field_4245.field_70, arg0.method_53());
        this.set(field_4245.field_71, arg0.method_54());
        this.set(field_4245.field_72, arg0.method_55());
        this.set(field_4245.field_73, arg0.method_56() ? 0 : 1);
        this.set(field_4245.field_74, 0);
        this.set(field_4245.field_79, arg0.method_57() ? 1 : 0);
        this.set(field_4245.field_80, (ColourUtils.method_20(arg0.method_58()) << 8) | 255);
        this.set(field_4245.field_81, arg0.method_59());
        this.set(field_4245.field_82, arg0.method_60());
        this.set(field_4245.field_83, arg0.method_61() ? 1 : 0);
    }

    // 855 obf: bootstrap.bw._bcq
    serialize(): Uint32Array {
        return new Uint32Array(BufferHeap.field_15!.slice(this.field_57.field_3 * 4, this.field_57.field_3 * 4 + this.field_57.field_26));
    }

    // 855 obf: bootstrap.bw._bfd
    getID(): number {
        return this.get(field_4245.field_58);
    }

    // 855 obf: bootstrap.bw.getSize
    getSize(): number {
        return this.get(field_4245.size);
    }

    // 855 obf: bootstrap.bw._czw
    method_26(): boolean {
        return this.get(field_4245.method_26) === 1;
    }

    // 855 obf: bootstrap.bw._czx
    method_27(): boolean {
        return this.get(field_4245.method_27) === 1;
    }

    // 855 obf: bootstrap.bw._czy
    method_28(): boolean {
        return this.get(field_4245.method_28) === 1;
    }

    // 855 obf: bootstrap.bw._czz
    method_29(): boolean {
        return this.get(field_4245.method_29) === 1;
    }

    // 855 obf: bootstrap.bw._daa
    method_30(): boolean {
        return this.get(field_4245.method_30) === 1;
    }

    // 855 obf: bootstrap.bw._dcm
    method_36(): number {
        return this.get(field_4245.field_59);
    }

    // 855 obf: bootstrap.bw._dcn
    method_37(): number {
        return this.get(field_4245.field_60);
    }

    // 855 obf: bootstrap.bw._lgg
    method_62(): boolean {
        return this.get(field_4245.field_61) === 1;
    }

    // 855 obf: bootstrap.bw._lgh
    method_63(): boolean {
        return this.get(field_4245.field_62) === 1;
    }

    // 855 obf: bootstrap.bw._lgi
    method_64(): boolean {
        return this.get(field_4245.field_63) === 1;
    }

    // 855 obf: bootstrap.bw._lgj
    method_65(): boolean {
        return this.get(field_4245.field_64) === 1;
    }

    // 855 obf: bootstrap.bw._lgk
    method_66(): boolean {
        return this.get(field_4245.field_65) === 1;
    }

    // 855 obf: bootstrap.bw._dcw
    method_43(): number {
        return this.get(field_4245.field_66);
    }

    // 855 obf: bootstrap.bw._dcx
    method_44(): number {
        return this.get(field_4245.field_67);
    }

    // 855 obf: bootstrap.bw._lgm
    method_67(): number {
        return this.get(field_4245.field_68);
    }

    // 855 obf: bootstrap.bw._gal
    method_68(): number {
        return this.get(field_4245.field_75);
    }

    // 855 obf: bootstrap.bw._lgo
    method_69(): number {
        return this.get(field_4245.field_76);
    }

    // 855 obf: bootstrap.bw._lgp
    method_70(): number {
        return this.get(field_4245.field_77);
    }

    // 855 obf: bootstrap.bw._lgq
    method_71(): number {
        return this.get(field_4245.field_78);
    }

    // 855 obf: bootstrap.bw._ddg
    method_50(): number {
        return this.get(field_4245.field_69);
    }

    // 855 obf: bootstrap.bw._ddi
    method_51(): number {
        return this.get(field_4245.blendMode);
    }

    // 855 obf: bootstrap.bw._ddj
    method_52(): number {
        return this.get(field_4245.alphaMode);
    }

    // 855 obf: bootstrap.bw._ddl
    method_53(): number {
        return this.get(field_4245.field_70);
    }

    // 855 obf: bootstrap.bw._ddn
    method_54(): number {
        return this.get(field_4245.field_71);
    }

    // 855 obf: bootstrap.bw._ddo
    method_55(): number {
        return this.get(field_4245.field_72);
    }

    // 855 obf: bootstrap.bw._lgs
    method_72(): boolean {
        return this.get(field_4245.field_73) === 1;
    }

    // 855 obf: bootstrap.bw._lgt
    method_73(): boolean {
        return this.get(field_4245.field_74) === 1;
    }

    // 855 obf: bootstrap.bw._dbn
    method_74(): boolean {
        return this.get(field_4245.field_79) === 1;
    }

    // 855 obf: bootstrap.bw._lgv
    method_75(): number {
        return this.get(field_4245.field_80);
    }

    // 855 obf: bootstrap.bw._ded
    method_59(): number {
        return this.get(field_4245.field_81);
    }

    // 855 obf: bootstrap.bw._deb
    method_60(): number {
        return this.get(field_4245.field_82);
    }

    // 855 obf: bootstrap.bw._lgx
    method_76(): boolean {
        return this.get(field_4245.field_83) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
