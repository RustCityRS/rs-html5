import type { class_72 } from './class_72';
import { BufferHeap } from '../core/memory/BufferHeap';
import { ColourUtils } from '../math/colour/ColourUtils';

// 783 obf: bootstrap.he.c
const field_4597 = {
    // 783 obf: bootstrap.he.size
    size: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cxn
    field_1044: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyf
    field_1045: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._dat
    field_1046: {
        type: BufferHeap.field_6,
        field_20: -1,
        field_19: 6
    },
    // 783 obf: bootstrap.he._dau
    field_1047: {
        type: BufferHeap.field_7,
        field_20: 0,
        field_19: 6
    },
    // 783 obf: bootstrap.he._cxq
    field_1048: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyi
    field_1049: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cxo
    field_1050: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyg
    field_1051: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyu
    field_1052: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cxs
    field_1053: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyj
    field_1054: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyc
    field_1055: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyr
    field_1056: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cxu
    field_1057: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyk
    field_1058: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cxv
    field_1059: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cym
    field_1060: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cxx
    field_1061: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyn
    field_1062: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cxy
    field_1063: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyp
    field_1064: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cya
    field_1065: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cyq
    field_1066: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyd
    field_1067: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 783 obf: bootstrap.he._cys
    field_1068: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyw
    field_1069: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyx
    field_1070: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyy
    field_1071: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cyz
    field_1072: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czb
    field_1073: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czc
    field_1074: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czd
    field_1075: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cze
    field_1076: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czg
    field_1077: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czh
    field_1078: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czj
    field_1079: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksa
    field_1080: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czr
    field_1081: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czt
    blendMode: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._cte
    alphaMode: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czv
    field_1082: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czx
    field_1083: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._czy
    field_1084: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksc
    field_1085: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksd
    field_1086: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._kse
    field_1087: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksg
    field_1088: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksi
    field_1089: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksk
    field_1090: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksl
    field_1091: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._ksm
    field_1092: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._dao
    field_1093: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 783 obf: bootstrap.he._dam
    field_1094: {
        type: BufferHeap.field_7,
        field_20: 0
    }
};
// 783 obf: bootstrap.he.a
let field_4598: number | undefined = undefined;

// 783 obf: bootstrap.he
export class class_114 {
    // 783 obf: bootstrap.he._kso
    readonly field_1043: { field_3: number; field_26: number };

    // 783 obf: bootstrap.he.<init>
    constructor(arg0?: class_72, arg1?: ArrayBuffer) {
        if (field_4598 === undefined) {
            field_4598 = (BufferHeap.method_4 as ((arg0: typeof field_4597) => number) & typeof BufferHeap.method_4)(field_4597);
        }
        if (arg0 !== undefined) {
            this.field_1043 = BufferHeap.method_2(field_4598) as { field_3: number; field_26: number };
            (
                BufferHeap.method_5 as ((arg0: typeof field_4597, arg1: { field_3: number; field_26: number }) => void) &
                    typeof BufferHeap.method_5
            )(field_4597, this.field_1043);
            this.method_1(arg0);
        } else if (arg1 !== undefined) {
            this.field_1043 = BufferHeap.method_2(arg1.byteLength) as { field_3: number; field_26: number };
            (
                BufferHeap.field_18!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_1043.field_3);
        } else {
            throw new Error('1314 ');
        }
    }

    // 783 obf: bootstrap.he.set
    set(
        arg0: {
            type: typeof BufferHeap.field_7 | typeof BufferHeap.field_6 | typeof BufferHeap.field_4;

            // 783 obf: bootstrap._ctz
            field_15?: Uint32Array | Int32Array | Float32Array;
            // 783 obf: bootstrap._cum
            field_3?: number;
        },
        arg1: number
    ): void {
        arg0.field_15![this.field_1043.field_3 + arg0.field_3!] = arg1;
    }

    // 783 obf: bootstrap.he.get
    get(arg0: {
        type: typeof BufferHeap.field_7 | typeof BufferHeap.field_6 | typeof BufferHeap.field_4;

        // 783 obf: bootstrap._ctz
        field_15?: Uint32Array | Int32Array | Float32Array;
        // 783 obf: bootstrap._cum
        field_3?: number;
    }): number {
        return arg0.field_15![this.field_1043.field_3 + arg0.field_3!];
    }

    // 783 obf: bootstrap.he._bg
    method_1(arg0: class_72): void {
        this.set(field_4597.size, arg0.getSize());
        this.set(field_4597.field_1044, arg0.method_822());
        this.set(field_4597.field_1050, arg0.method_823());
        this.set(field_4597.field_1048, arg0.method_824());
        this.set(field_4597.field_1052, arg0.method_825());
        this.set(field_4597.field_1053, arg0.method_826());
        this.set(field_4597.field_1057, arg0.method_827());
        this.set(field_4597.field_1059, arg0.method_828());
        this.set(field_4597.field_1061, arg0.method_829());
        this.set(field_4597.field_1063, arg0.method_830());
        this.set(field_4597.field_1063, arg0.method_830());
        this.set(field_4597.field_1065, arg0.method_831());
        this.set(field_4597.field_1055, arg0.method_832());
        this.set(field_4597.field_1067, arg0.method_833());
        this.set(field_4597.field_1045, arg0.method_834());
        this.set(field_4597.field_1051, arg0.method_835());
        this.set(field_4597.field_1049, arg0.method_836());
        this.set(field_4597.field_1054, arg0.method_837());
        this.set(field_4597.field_1058, arg0.method_838());
        this.set(field_4597.field_1060, arg0.method_839());
        this.set(field_4597.field_1062, arg0.method_840());
        this.set(field_4597.field_1064, arg0.method_841());
        this.set(field_4597.field_1066, arg0.method_842());
        this.set(field_4597.field_1056, arg0.method_843());
        this.set(field_4597.field_1068, arg0.method_844());
        const var1 = arg0.method_845();
        if (var1 !== undefined) {
            for (let var2 = 0; var2 < field_4597.field_1046.field_19; var2++) {
                BufferHeap.field_17![
                    this.field_1043.field_3 +
                        (field_4597.field_1046 as { type: { field_5: unknown }; field_20: number; field_19: number } & { field_3: number })
                            .field_3 +
                        var2
                ] = var1[var2] as number;
            }
        }
        const var3 = arg0.method_846();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < field_4597.field_1047.field_19; var4++) {
                BufferHeap.field_17![
                    this.field_1043.field_3 +
                        (field_4597.field_1047 as { type: { field_5: unknown }; field_20: number; field_19: number } & { field_3: number })
                            .field_3 +
                        var4
                ] = var3[var4];
            }
        }
        this.set(field_4597.field_1069, arg0.method_847() / 64);
        this.set(field_4597.field_1070, arg0.method_848() / 64);
        this.set(field_4597.field_1071, arg0.method_849() / 64);
        this.set(field_4597.field_1072, arg0.method_850() / 64);
        this.set(field_4597.field_1073, arg0.method_851() ? 1 : 0);
        this.set(field_4597.field_1074, arg0.method_852() ? 1 : 0);
        this.set(field_4597.field_1075, arg0.method_853() ? 1 : 0);
        this.set(field_4597.field_1076, arg0.method_854() ? 1 : 0);
        this.set(field_4597.field_1077, arg0.method_855() ? 1 : 0);
        this.set(field_4597.field_1078, arg0.method_856());
        this.set(field_4597.field_1079, arg0.method_857());
        this.set(field_4597.field_1080, ((arg0.method_858() & 0xffffff) << 8) | ((arg0.method_858() >> 24) & 255));
        this.set(field_4597.field_1087, ((arg0.method_859() & 0xffffff) << 8) | ((arg0.method_859() >> 24) & 255));
        this.set(field_4597.field_1088, ((arg0.method_860() & 0xffffff) << 8) | ((arg0.method_860() >> 24) & 255));
        this.set(field_4597.field_1089, ((arg0.method_861() & 0xffffff) << 8) | ((arg0.method_861() >> 24) & 255));
        this.set(field_4597.field_1090, ((arg0.method_862() & 0xffffff) << 8) | ((arg0.method_862() >> 24) & 255));
        this.set(field_4597.field_1081, arg0.method_863());
        this.set(field_4597.blendMode, arg0.method_303());
        this.set(field_4597.alphaMode, arg0.method_864());
        this.set(field_4597.field_1082, arg0.method_865());
        this.set(field_4597.field_1083, arg0.method_866());
        this.set(field_4597.field_1084, arg0.method_867());
        this.set(field_4597.field_1085, arg0.method_868() ? 0 : 1);
        this.set(field_4597.field_1086, 0);
        this.set(field_4597.field_1091, arg0.method_869() ? 1 : 0);
        this.set(field_4597.field_1092, (ColourUtils.method_30(arg0.method_870()) << 8) | 255);
        this.set(field_4597.field_1093, arg0.method_871());
        this.set(field_4597.field_1094, arg0.method_872());
    }

    // 783 obf: bootstrap.he._bcp
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_15!.slice(this.field_1043.field_3 * 4, this.field_1043.field_3 * 4 + this.field_1043.field_26)
        );
    }

    // 783 obf: bootstrap.he.getSize
    getSize(): number {
        return this.get(field_4597.size);
    }

    // 783 obf: bootstrap.he._dbg
    method_822(): number {
        return this.get(field_4597.field_1044);
    }

    // 783 obf: bootstrap.he._dbv
    method_834(): number {
        return this.get(field_4597.field_1045);
    }

    // 783 obf: bootstrap.he._ksq
    method_873(arg0: number): number {
        return BufferHeap.field_17![
            this.field_1043.field_3 +
                (field_4597.field_1046 as { type: { field_5: unknown }; field_20: number; field_19: number } & { field_3: number })
                    .field_3 +
                arg0
        ];
    }

    // 783 obf: bootstrap.he._ksr
    method_874(arg0: number): number {
        return BufferHeap.field_18![
            this.field_1043.field_3 +
                (field_4597.field_1047 as { type: { field_5: unknown }; field_20: number; field_19: number } & { field_3: number })
                    .field_3 +
                arg0
        ];
    }

    // 783 obf: bootstrap.he._dbj
    method_823(): number {
        return this.get(field_4597.field_1050);
    }

    // 783 obf: bootstrap.he._dbz
    method_835(): number {
        return this.get(field_4597.field_1051);
    }

    // 783 obf: bootstrap.he._dbk
    method_824(): number {
        return this.get(field_4597.field_1048);
    }

    // 783 obf: bootstrap.he._dca
    method_836(): number {
        return this.get(field_4597.field_1049);
    }

    // 783 obf: bootstrap.he._dcp
    method_825(): number {
        return this.get(field_4597.field_1052);
    }

    // 783 obf: bootstrap.he._dbl
    method_826(): number {
        return this.get(field_4597.field_1053);
    }

    // 783 obf: bootstrap.he._dcc
    method_837(): number {
        return this.get(field_4597.field_1054);
    }

    // 783 obf: bootstrap.he._dbm
    method_827(): number {
        return this.get(field_4597.field_1057);
    }

    // 783 obf: bootstrap.he._dcd
    method_838(): number {
        return this.get(field_4597.field_1058);
    }

    // 783 obf: bootstrap.he._dbo
    method_828(): number {
        return this.get(field_4597.field_1059);
    }

    // 783 obf: bootstrap.he._dcf
    method_839(): number {
        return this.get(field_4597.field_1060);
    }

    // 783 obf: bootstrap.he._dbp
    method_829(): number {
        return this.get(field_4597.field_1061);
    }

    // 783 obf: bootstrap.he._dch
    method_840(): number {
        return this.get(field_4597.field_1062);
    }

    // 783 obf: bootstrap.he._dbq
    method_830(): number {
        return this.get(field_4597.field_1063);
    }

    // 783 obf: bootstrap.he._dcj
    method_841(): number {
        return this.get(field_4597.field_1064);
    }

    // 783 obf: bootstrap.he._dbr
    method_831(): number {
        return this.get(field_4597.field_1065);
    }

    // 783 obf: bootstrap.he._dck
    method_842(): number {
        return this.get(field_4597.field_1066);
    }

    // 783 obf: bootstrap.he._dbs
    method_832(): number {
        return this.get(field_4597.field_1055);
    }

    // 783 obf: bootstrap.he._dcm
    method_843(): number {
        return this.get(field_4597.field_1056);
    }

    // 783 obf: bootstrap.he._dbt
    method_833(): number {
        return this.get(field_4597.field_1067);
    }

    // 783 obf: bootstrap.he._dco
    method_844(): number {
        return this.get(field_4597.field_1068);
    }

    // 783 obf: bootstrap.he._dcr
    method_847(): number {
        return this.get(field_4597.field_1069);
    }

    // 783 obf: bootstrap.he._dcs
    method_848(): number {
        return this.get(field_4597.field_1070);
    }

    // 783 obf: bootstrap.he._dcu
    method_849(): number {
        return this.get(field_4597.field_1071);
    }

    // 783 obf: bootstrap.he._dcv
    method_850(): number {
        return this.get(field_4597.field_1072);
    }

    // 783 obf: bootstrap.he._kst
    method_875(): boolean {
        return this.get(field_4597.field_1073) === 1;
    }

    // 783 obf: bootstrap.he._ksu
    method_876(): boolean {
        return this.get(field_4597.field_1074) === 1;
    }

    // 783 obf: bootstrap.he._ksv
    method_877(): boolean {
        return this.get(field_4597.field_1075) === 1;
    }

    // 783 obf: bootstrap.he._ksw
    method_878(): boolean {
        return this.get(field_4597.field_1076) === 1;
    }

    // 783 obf: bootstrap.he._ksy
    method_879(): boolean {
        return this.get(field_4597.field_1077) === 1;
    }

    // 783 obf: bootstrap.he._ddc
    method_856(): number {
        return this.get(field_4597.field_1078);
    }

    // 783 obf: bootstrap.he._ddd
    method_857(): number {
        return this.get(field_4597.field_1079);
    }

    // 783 obf: bootstrap.he._kta
    method_880(): number {
        return this.get(field_4597.field_1080);
    }

    // 783 obf: bootstrap.he._fwd
    method_881(): number {
        return this.get(field_4597.field_1087);
    }

    // 783 obf: bootstrap.he._ktb
    method_882(): number {
        return this.get(field_4597.field_1088);
    }

    // 783 obf: bootstrap.he._ktc
    method_883(): number {
        return this.get(field_4597.field_1089);
    }

    // 783 obf: bootstrap.he._ktd
    method_884(): number {
        return this.get(field_4597.field_1090);
    }

    // 783 obf: bootstrap.he._ddn
    method_863(): number {
        return this.get(field_4597.field_1081);
    }

    // 783 obf: bootstrap.he._ddo
    method_303(): number {
        return this.get(field_4597.blendMode);
    }

    // 783 obf: bootstrap.he._ddq
    method_864(): number {
        return this.get(field_4597.alphaMode);
    }

    // 783 obf: bootstrap.he._ddr
    method_865(): number {
        return this.get(field_4597.field_1082);
    }

    // 783 obf: bootstrap.he._dds
    method_866(): number {
        return this.get(field_4597.field_1083);
    }

    // 783 obf: bootstrap.he._ddu
    method_867(): number {
        return this.get(field_4597.field_1084);
    }

    // 783 obf: bootstrap.he._kte
    method_797(): boolean {
        return this.get(field_4597.field_1085) === 1;
    }

    // 783 obf: bootstrap.he._ktg
    method_885(): boolean {
        return this.get(field_4597.field_1086) === 1;
    }

    // 783 obf: bootstrap.he._daa
    method_886(): boolean {
        return this.get(field_4597.field_1091) === 1;
    }

    // 783 obf: bootstrap.he._kth
    method_887(): number {
        return this.get(field_4597.field_1092);
    }

    // 783 obf: bootstrap.he._dem
    method_871(): number {
        return this.get(field_4597.field_1093);
    }

    // 783 obf: bootstrap.he._del
    method_872(): number {
        return this.get(field_4597.field_1094);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
