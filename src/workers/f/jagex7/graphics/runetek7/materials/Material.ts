import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 789 obf: f.fhv.c
const field_9290 = {
    // 789 obf: f.fhv._dsh
    materialID: {
        type: BufferHeap.field_8279,
        field_8286: -1
    },
    // 789 obf: f.fhv.size
    size: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsi
    method_6302: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsj
    method_6303: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsl
    method_6304: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsn
    method_6305: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsv
    speedU: {
        type: BufferHeap.field_8277,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsx
    speedV: {
        type: BufferHeap.field_8277,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsp
    field_8319: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsr
    field_8320: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtr
    field_8330: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtt
    field_8331: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtk
    hdr: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dsz
    field_8321: {
        type: BufferHeap.field_8277,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtb
    field_8322: {
        type: BufferHeap.field_8277,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqd
    field_8689: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dbf
    blendMode: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtm
    field_8329: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqf
    field_8690: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqh
    field_8691: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqi
    field_8692: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqj
    field_8693: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rql
    field_8694: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqn
    field_8695: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqo
    field_8696: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqp
    field_8697: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8280,
        field_8286: 0
    },
    // 789 obf: f.fhv._rqr
    field_8698: {
        type: BufferHeap.field_8280,
        field_8286: 0
    }
};
// 789 obf: f.fhv.a
let field_9291: number | undefined = undefined;

// 789 obf: f.fhv
export class Material {
    // 789 obf: f.fhv._ldc
    readonly field_8563: { field_8276: number; field_8292: number };

    // 789 obf: f.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9291 === undefined) {
            field_9291 = (BufferHeap.method_6256 as ((arg0: typeof field_9290) => number) & typeof BufferHeap.method_6256)(field_9290);
        }
        if (arg0 !== undefined) {
            this.field_8563 = BufferHeap.method_6255(field_9291) as { field_8276: number; field_8292: number };
            (
                BufferHeap.method_6257 as ((arg0: typeof field_9290, arg1: { field_8276: number; field_8292: number }) => void) &
                    typeof BufferHeap.method_6257
            )(field_9290, this.field_8563);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8563 = BufferHeap.method_6255(arg1.byteLength) as { field_8276: number; field_8292: number };
            (
                BufferHeap.field_8284!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8563.field_8276);
        } else {
            throw new Error('2876 ');
        }
    }

    // 789 obf: f.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8279 | typeof BufferHeap.field_8280 | typeof BufferHeap.field_8277;

            // 789 obf: f._dcy
            field_8281?: Int32Array | Uint32Array | Float32Array;
            // 789 obf: f._ddl
            field_8276?: number;
        },
        arg1: number
    ): void {
        arg0.field_8281![this.field_8563.field_8276 + arg0.field_8276!] = arg1;
    }

    // 789 obf: f.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8279 | typeof BufferHeap.field_8280 | typeof BufferHeap.field_8277;

        // 789 obf: f._dcy
        field_8281?: Int32Array | Uint32Array | Float32Array;
        // 789 obf: f._ddl
        field_8276?: number;
    }): number {
        return arg0.field_8281![this.field_8563.field_8276 + arg0.field_8276!];
    }

    // 789 obf: f.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9290.materialID, arg0.getID());
        this.set(field_9290.size, arg0.getSize());
        this.set(field_9290.method_6302, arg0.method_6276() ? 1 : 0);
        this.set(field_9290.method_6303, arg0.method_6277() ? 1 : 0);
        this.set(field_9290.method_6304, arg0.method_6278() ? 1 : 0);
        this.set(field_9290.method_6305, arg0.method_6279() ? 1 : 0);
        this.set(field_9290.isCubemap, arg0.method_6280() ? 1 : 0);
        this.set(field_9290.speedU, arg0.method_6282() / 64);
        this.set(field_9290.speedV, arg0.method_6283() / 64);
        this.set(field_9290.field_8319, arg0.method_6284() ? 1 : 0);
        this.set(field_9290.field_8320, arg0.method_6285() ? 1 : 0);
        this.set(field_9290.field_8330, arg0.method_6286() ? 1 : 0);
        this.set(field_9290.field_8331, arg0.method_6287() ? 1 : 0);
        this.set(field_9290.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9290.field_8321, arg0.method_6288());
        this.set(field_9290.field_8322, arg0.method_6289());
        this.set(field_9290.field_8689, ((arg0.method_6290() & 0xffffff) << 8) | ((arg0.method_6290() >> 24) & 255));
        this.set(field_9290.field_8692, ((arg0.method_6291() & 0xffffff) << 8) | ((arg0.method_6291() >> 24) & 255));
        this.set(field_9290.field_8693, ((arg0.method_6292() & 0xffffff) << 8) | ((arg0.method_6292() >> 24) & 255));
        this.set(field_9290.field_8694, ((arg0.method_6293() & 0xffffff) << 8) | ((arg0.method_6293() >> 24) & 255));
        this.set(field_9290.field_8695, ((arg0.method_6294() & 0xffffff) << 8) | ((arg0.method_6294() >> 24) & 255));
        this.set(field_9290.facetMode, arg0.getFacetMode());
        this.set(field_9290.blendMode, arg0.getBlendMode());
        this.set(field_9290.alphaMode, arg0.getAlphaMode());
        this.set(field_9290.field_8329, arg0.method_6295());
        this.set(field_9290.repeatS, arg0.getRepeatS());
        this.set(field_9290.repeatT, arg0.getRepeatT());
        this.set(field_9290.field_8690, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9290.field_8691, 0);
        this.set(field_9290.field_8696, arg0.method_6296() ? 1 : 0);
        this.set(field_9290.field_8697, (ColourUtils.method_6553(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9290.legacyWhiteness, arg0.getSaturation());
        this.set(field_9290.legacyBrightness, arg0.getLightness());
        this.set(field_9290.field_8698, arg0.isLowDetail() ? 1 : 0);
    }

    // 789 obf: f.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8281!.slice(this.field_8563.field_8276 * 4, this.field_8563.field_8276 * 4 + this.field_8563.field_8292)
        );
    }

    // 789 obf: f.fhv._bjx
    getID(): number {
        return this.get(field_9290.materialID);
    }

    // 789 obf: f.fhv.getSize
    getSize(): number {
        return this.get(field_9290.size);
    }

    // 789 obf: f.fhv._dsi
    method_6302(): boolean {
        return this.get(field_9290.method_6302) === 1;
    }

    // 789 obf: f.fhv._dsj
    method_6303(): boolean {
        return this.get(field_9290.method_6303) === 1;
    }

    // 789 obf: f.fhv._dsl
    method_6304(): boolean {
        return this.get(field_9290.method_6304) === 1;
    }

    // 789 obf: f.fhv._dsn
    method_6305(): boolean {
        return this.get(field_9290.method_6305) === 1;
    }

    // 789 obf: f.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9290.isCubemap) === 1;
    }

    // 789 obf: f.fhv._duy
    method_6282(): number {
        return this.get(field_9290.speedU);
    }

    // 789 obf: f.fhv._duz
    method_6283(): number {
        return this.get(field_9290.speedV);
    }

    // 789 obf: f.fhv._rqs
    method_6558(): boolean {
        return this.get(field_9290.field_8319) === 1;
    }

    // 789 obf: f.fhv._rqt
    method_6559(): boolean {
        return this.get(field_9290.field_8320) === 1;
    }

    // 789 obf: f.fhv._rqu
    method_6560(): boolean {
        return this.get(field_9290.field_8330) === 1;
    }

    // 789 obf: f.fhv._rqw
    method_6561(): boolean {
        return this.get(field_9290.field_8331) === 1;
    }

    // 789 obf: f.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9290.hdr) === 1;
    }

    // 789 obf: f.fhv._dvi
    method_6288(): number {
        return this.get(field_9290.field_8321);
    }

    // 789 obf: f.fhv._dvj
    method_6289(): number {
        return this.get(field_9290.field_8322);
    }

    // 789 obf: f.fhv._rqz
    method_6562(): number {
        return this.get(field_9290.field_8689);
    }

    // 789 obf: f.fhv._hyc
    method_6563(): number {
        return this.get(field_9290.field_8692);
    }

    // 789 obf: f.fhv._rrb
    method_6564(): number {
        return this.get(field_9290.field_8693);
    }

    // 789 obf: f.fhv._rrd
    method_6565(): number {
        return this.get(field_9290.field_8694);
    }

    // 789 obf: f.fhv._rrf
    method_6566(): number {
        return this.get(field_9290.field_8695);
    }

    // 789 obf: f.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9290.facetMode);
    }

    // 789 obf: f.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9290.blendMode);
    }

    // 789 obf: f.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9290.alphaMode);
    }

    // 789 obf: f.fhv._dvu
    method_6295(): number {
        return this.get(field_9290.field_8329);
    }

    // 789 obf: f.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9290.repeatS);
    }

    // 789 obf: f.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9290.repeatT);
    }

    // 789 obf: f.fhv._rrg
    method_6319(): boolean {
        return this.get(field_9290.field_8690) === 1;
    }

    // 789 obf: f.fhv._rrh
    method_6567(): boolean {
        return this.get(field_9290.field_8691) === 1;
    }

    // 789 obf: f.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9290.field_8696) === 1;
    }

    // 789 obf: f.fhv._rrj
    method_6568(): number {
        return this.get(field_9290.field_8697);
    }

    // 789 obf: f.fhv._dwl
    getSaturation(): number {
        return this.get(field_9290.legacyWhiteness);
    }

    // 789 obf: f.fhv._dwk
    getLightness(): number {
        return this.get(field_9290.legacyBrightness);
    }

    // 789 obf: f.fhv._rrl
    method_6569(): boolean {
        return this.get(field_9290.field_8698) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
