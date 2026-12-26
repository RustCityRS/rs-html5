import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 858 obf: f.dys.c
const field_6460 = {
    // 858 obf: f.dys._dsh
    materialID: {
        type: BufferHeap.field_5418,
        field_5425: -1
    },
    // 858 obf: f.dys.size
    size: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsi
    method_4571: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsj
    method_4572: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsl
    method_4573: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsn
    method_4574: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dso
    isCubemap: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsv
    speedU: {
        type: BufferHeap.field_5416,
        field_5425: 0
    },
    // 858 obf: f.dys._dsx
    speedV: {
        type: BufferHeap.field_5416,
        field_5425: 0
    },
    // 858 obf: f.dys._dsp
    field_5830: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsr
    field_5831: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtr
    field_5840: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtt
    field_5841: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtk
    hdr: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dsz
    field_5832: {
        type: BufferHeap.field_5416,
        field_5425: 0
    },
    // 858 obf: f.dys._dtb
    field_5833: {
        type: BufferHeap.field_5416,
        field_5425: 0
    },
    // 858 obf: f.dys._rqd
    field_5850: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtl
    facetMode: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._cyc
    blendMode: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dcd
    alphaMode: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtm
    field_5839: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtn
    repeatS: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dtp
    repeatT: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqf
    field_5851: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqh
    field_5852: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqi
    field_5853: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqj
    field_5854: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rql
    field_5855: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqn
    field_5856: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqo
    field_5857: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqp
    field_5858: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_5419,
        field_5425: 0
    },
    // 858 obf: f.dys._rqr
    field_5859: {
        type: BufferHeap.field_5419,
        field_5425: 0
    }
};
// 858 obf: f.dys.a
let field_6461: number | undefined = undefined;

// 858 obf: f.dys
export class Material {
    // 858 obf: f.dys._ldc
    readonly field_5736: { field_5415: number; field_5431: number };

    // 858 obf: f.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_6461 === undefined) {
            field_6461 = (BufferHeap.method_4247 as ((arg0: typeof field_6460) => number) & typeof BufferHeap.method_4247)(field_6460);
        }
        if (arg0 !== undefined) {
            this.field_5736 = BufferHeap.method_4246(field_6461) as { field_5415: number; field_5431: number };
            (
                BufferHeap.method_4248 as ((arg0: typeof field_6460, arg1: { field_5415: number; field_5431: number }) => void) &
                    typeof BufferHeap.method_4248
            )(field_6460, this.field_5736);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_5736 = BufferHeap.method_4246(arg1.byteLength) as { field_5415: number; field_5431: number };
            (
                BufferHeap.field_5423!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_5736.field_5415);
        } else {
            throw new Error('2152 ');
        }
    }

    // 858 obf: f.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_5418 | typeof BufferHeap.field_5419 | typeof BufferHeap.field_5416;

            // 858 obf: f._dcy
            field_5420?: Int32Array | Uint32Array | Float32Array;
            // 858 obf: f._ddl
            field_5415?: number;
        },
        arg1: number
    ): void {
        arg0.field_5420![this.field_5736.field_5415 + arg0.field_5415!] = arg1;
    }

    // 858 obf: f.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_5418 | typeof BufferHeap.field_5419 | typeof BufferHeap.field_5416;

        // 858 obf: f._dcy
        field_5420?: Int32Array | Uint32Array | Float32Array;
        // 858 obf: f._ddl
        field_5415?: number;
    }): number {
        return arg0.field_5420![this.field_5736.field_5415 + arg0.field_5415!];
    }

    // 858 obf: f.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_6460.materialID, arg0.getID());
        this.set(field_6460.size, arg0.getSize());
        this.set(field_6460.method_4571, arg0.method_4548() ? 1 : 0);
        this.set(field_6460.method_4572, arg0.method_4549() ? 1 : 0);
        this.set(field_6460.method_4573, arg0.method_4550() ? 1 : 0);
        this.set(field_6460.method_4574, arg0.method_4551() ? 1 : 0);
        this.set(field_6460.isCubemap, arg0.method_4552() ? 1 : 0);
        this.set(field_6460.speedU, arg0.method_4554() / 64);
        this.set(field_6460.speedV, arg0.method_4555() / 64);
        this.set(field_6460.field_5830, arg0.method_4556() ? 1 : 0);
        this.set(field_6460.field_5831, arg0.method_4557() ? 1 : 0);
        this.set(field_6460.field_5840, arg0.method_4558() ? 1 : 0);
        this.set(field_6460.field_5841, arg0.method_4559() ? 1 : 0);
        this.set(field_6460.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_6460.field_5832, arg0.method_4560());
        this.set(field_6460.field_5833, arg0.method_4561());
        this.set(field_6460.field_5850, ((arg0.method_4562() & 0xffffff) << 8) | ((arg0.method_4562() >> 24) & 255));
        this.set(field_6460.field_5853, ((arg0.method_4482() & 0xffffff) << 8) | ((arg0.method_4482() >> 24) & 255));
        this.set(field_6460.field_5854, ((arg0.method_4483() & 0xffffff) << 8) | ((arg0.method_4483() >> 24) & 255));
        this.set(field_6460.field_5855, ((arg0.method_4481() & 0xffffff) << 8) | ((arg0.method_4481() >> 24) & 255));
        this.set(field_6460.field_5856, ((arg0.method_4563() & 0xffffff) << 8) | ((arg0.method_4563() >> 24) & 255));
        this.set(field_6460.facetMode, arg0.getFacetMode());
        this.set(field_6460.blendMode, arg0.getBlendMode());
        this.set(field_6460.alphaMode, arg0.getAlphaMode());
        this.set(field_6460.field_5839, arg0.method_4564());
        this.set(field_6460.repeatS, arg0.getRepeatS());
        this.set(field_6460.repeatT, arg0.getRepeatT());
        this.set(field_6460.field_5851, arg0.isHighDetail() ? 0 : 1);
        this.set(field_6460.field_5852, 0);
        this.set(field_6460.field_5857, arg0.method_4565() ? 1 : 0);
        this.set(field_6460.field_5858, (ColourUtils.method_4575(arg0.getAverageColour()) << 8) | 255);
        this.set(field_6460.legacyWhiteness, arg0.getSaturation());
        this.set(field_6460.legacyBrightness, arg0.getLightness());
        this.set(field_6460.field_5859, arg0.isLowDetail() ? 1 : 0);
    }

    // 858 obf: f.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_5420!.slice(this.field_5736.field_5415 * 4, this.field_5736.field_5415 * 4 + this.field_5736.field_5431)
        );
    }

    // 858 obf: f.dys._bjx
    getID(): number {
        return this.get(field_6460.materialID);
    }

    // 858 obf: f.dys.getSize
    getSize(): number {
        return this.get(field_6460.size);
    }

    // 858 obf: f.dys._dsi
    method_4571(): boolean {
        return this.get(field_6460.method_4571) === 1;
    }

    // 858 obf: f.dys._dsj
    method_4572(): boolean {
        return this.get(field_6460.method_4572) === 1;
    }

    // 858 obf: f.dys._dsl
    method_4573(): boolean {
        return this.get(field_6460.method_4573) === 1;
    }

    // 858 obf: f.dys._dsn
    method_4574(): boolean {
        return this.get(field_6460.method_4574) === 1;
    }

    // 858 obf: f.dys._dso
    isCubemap(): boolean {
        return this.get(field_6460.isCubemap) === 1;
    }

    // 858 obf: f.dys._duy
    method_4554(): number {
        return this.get(field_6460.speedU);
    }

    // 858 obf: f.dys._duz
    method_4555(): number {
        return this.get(field_6460.speedV);
    }

    // 858 obf: f.dys._rqs
    method_4580(): boolean {
        return this.get(field_6460.field_5830) === 1;
    }

    // 858 obf: f.dys._rqt
    method_4581(): boolean {
        return this.get(field_6460.field_5831) === 1;
    }

    // 858 obf: f.dys._rqu
    method_4582(): boolean {
        return this.get(field_6460.field_5840) === 1;
    }

    // 858 obf: f.dys._rqw
    method_4583(): boolean {
        return this.get(field_6460.field_5841) === 1;
    }

    // 858 obf: f.dys._rqy
    isHdr(): boolean {
        return this.get(field_6460.hdr) === 1;
    }

    // 858 obf: f.dys._dvi
    method_4560(): number {
        return this.get(field_6460.field_5832);
    }

    // 858 obf: f.dys._dvj
    method_4561(): number {
        return this.get(field_6460.field_5833);
    }

    // 858 obf: f.dys._rqz
    method_4584(): number {
        return this.get(field_6460.field_5850);
    }

    // 858 obf: f.dys._hyc
    method_4585(): number {
        return this.get(field_6460.field_5853);
    }

    // 858 obf: f.dys._rrb
    method_4586(): number {
        return this.get(field_6460.field_5854);
    }

    // 858 obf: f.dys._rrd
    method_4587(): number {
        return this.get(field_6460.field_5855);
    }

    // 858 obf: f.dys._rrf
    method_4588(): number {
        return this.get(field_6460.field_5856);
    }

    // 858 obf: f.dys._dvs
    getFacetMode(): number {
        return this.get(field_6460.facetMode);
    }

    // 858 obf: f.dys._cyl
    getBlendMode(): number {
        return this.get(field_6460.blendMode);
    }

    // 858 obf: f.dys._dvt
    getAlphaMode(): number {
        return this.get(field_6460.alphaMode);
    }

    // 858 obf: f.dys._dvu
    method_4564(): number {
        return this.get(field_6460.field_5839);
    }

    // 858 obf: f.dys._dvv
    getRepeatS(): number {
        return this.get(field_6460.repeatS);
    }

    // 858 obf: f.dys._dvw
    getRepeatT(): number {
        return this.get(field_6460.repeatT);
    }

    // 858 obf: f.dys._rrg
    method_4547(): boolean {
        return this.get(field_6460.field_5851) === 1;
    }

    // 858 obf: f.dys._rrh
    method_4589(): boolean {
        return this.get(field_6460.field_5852) === 1;
    }

    // 858 obf: f.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_6460.field_5857) === 1;
    }

    // 858 obf: f.dys._rrj
    method_4590(): number {
        return this.get(field_6460.field_5858);
    }

    // 858 obf: f.dys._dwl
    getSaturation(): number {
        return this.get(field_6460.legacyWhiteness);
    }

    // 858 obf: f.dys._dwk
    getLightness(): number {
        return this.get(field_6460.legacyBrightness);
    }

    // 858 obf: f.dys._rrl
    method_4591(): boolean {
        return this.get(field_6460.field_5859) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
