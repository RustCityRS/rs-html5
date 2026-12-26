import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 855 obf: h.fhv.c
const field_9492 = {
    // 855 obf: h.fhv._dsh
    materialID: {
        type: BufferHeap.field_8478,
        field_8485: -1
    },
    // 855 obf: h.fhv.size
    size: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsi
    method_6446: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsj
    method_6447: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsl
    method_6448: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsn
    method_6449: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsv
    speedU: {
        type: BufferHeap.field_8476,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsx
    speedV: {
        type: BufferHeap.field_8476,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsp
    field_8518: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsr
    field_8519: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtr
    field_8529: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtt
    field_8530: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtk
    hdr: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dsz
    field_8520: {
        type: BufferHeap.field_8476,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtb
    field_8521: {
        type: BufferHeap.field_8476,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqd
    field_8891: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dbc
    blendMode: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtm
    field_8528: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqf
    field_8892: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqh
    field_8893: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqi
    field_8894: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqj
    field_8895: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rql
    field_8896: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqn
    field_8897: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqo
    field_8898: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqp
    field_8899: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8479,
        field_8485: 0
    },
    // 855 obf: h.fhv._rqr
    field_8900: {
        type: BufferHeap.field_8479,
        field_8485: 0
    }
};
// 855 obf: h.fhv.a
let field_9493: number | undefined = undefined;

// 855 obf: h.fhv
export class Material {
    // 855 obf: h.fhv._ldc
    readonly field_8763: { field_8475: number; field_8491: number };

    // 855 obf: h.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9493 === undefined) {
            field_9493 = (BufferHeap.method_6400 as ((arg0: typeof field_9492) => number) & typeof BufferHeap.method_6400)(field_9492);
        }
        if (arg0 !== undefined) {
            this.field_8763 = BufferHeap.method_6399(field_9493) as { field_8475: number; field_8491: number };
            (
                BufferHeap.method_6401 as ((arg0: typeof field_9492, arg1: { field_8475: number; field_8491: number }) => void) &
                    typeof BufferHeap.method_6401
            )(field_9492, this.field_8763);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8763 = BufferHeap.method_6399(arg1.byteLength) as { field_8475: number; field_8491: number };
            (
                BufferHeap.field_8483!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8763.field_8475);
        } else {
            throw new Error('2876 ');
        }
    }

    // 855 obf: h.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8478 | typeof BufferHeap.field_8479 | typeof BufferHeap.field_8476;

            // 855 obf: h._dcy
            field_8480?: Int32Array | Uint32Array | Float32Array;
            // 855 obf: h._ddl
            field_8475?: number;
        },
        arg1: number
    ): void {
        arg0.field_8480![this.field_8763.field_8475 + arg0.field_8475!] = arg1;
    }

    // 855 obf: h.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8478 | typeof BufferHeap.field_8479 | typeof BufferHeap.field_8476;

        // 855 obf: h._dcy
        field_8480?: Int32Array | Uint32Array | Float32Array;
        // 855 obf: h._ddl
        field_8475?: number;
    }): number {
        return arg0.field_8480![this.field_8763.field_8475 + arg0.field_8475!];
    }

    // 855 obf: h.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9492.materialID, arg0.getID());
        this.set(field_9492.size, arg0.getSize());
        this.set(field_9492.method_6446, arg0.method_6420() ? 1 : 0);
        this.set(field_9492.method_6447, arg0.method_6421() ? 1 : 0);
        this.set(field_9492.method_6448, arg0.method_6422() ? 1 : 0);
        this.set(field_9492.method_6449, arg0.method_6423() ? 1 : 0);
        this.set(field_9492.isCubemap, arg0.method_6424() ? 1 : 0);
        this.set(field_9492.speedU, arg0.method_6426() / 64);
        this.set(field_9492.speedV, arg0.method_6427() / 64);
        this.set(field_9492.field_8518, arg0.method_6428() ? 1 : 0);
        this.set(field_9492.field_8519, arg0.method_6429() ? 1 : 0);
        this.set(field_9492.field_8529, arg0.method_6430() ? 1 : 0);
        this.set(field_9492.field_8530, arg0.method_6431() ? 1 : 0);
        this.set(field_9492.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9492.field_8520, arg0.method_6432());
        this.set(field_9492.field_8521, arg0.method_6433());
        this.set(field_9492.field_8891, ((arg0.method_6434() & 0xffffff) << 8) | ((arg0.method_6434() >> 24) & 255));
        this.set(field_9492.field_8894, ((arg0.method_6435() & 0xffffff) << 8) | ((arg0.method_6435() >> 24) & 255));
        this.set(field_9492.field_8895, ((arg0.method_6436() & 0xffffff) << 8) | ((arg0.method_6436() >> 24) & 255));
        this.set(field_9492.field_8896, ((arg0.method_6437() & 0xffffff) << 8) | ((arg0.method_6437() >> 24) & 255));
        this.set(field_9492.field_8897, ((arg0.method_6438() & 0xffffff) << 8) | ((arg0.method_6438() >> 24) & 255));
        this.set(field_9492.facetMode, arg0.getFacetMode());
        this.set(field_9492.blendMode, arg0.getBlendMode());
        this.set(field_9492.alphaMode, arg0.getAlphaMode());
        this.set(field_9492.field_8528, arg0.method_6439());
        this.set(field_9492.repeatS, arg0.getRepeatS());
        this.set(field_9492.repeatT, arg0.getRepeatT());
        this.set(field_9492.field_8892, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9492.field_8893, 0);
        this.set(field_9492.field_8898, arg0.method_6440() ? 1 : 0);
        this.set(field_9492.field_8899, (ColourUtils.method_6697(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9492.legacyWhiteness, arg0.getSaturation());
        this.set(field_9492.legacyBrightness, arg0.getLightness());
        this.set(field_9492.field_8900, arg0.isLowDetail() ? 1 : 0);
    }

    // 855 obf: h.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8480!.slice(this.field_8763.field_8475 * 4, this.field_8763.field_8475 * 4 + this.field_8763.field_8491)
        );
    }

    // 855 obf: h.fhv._bjx
    getID(): number {
        return this.get(field_9492.materialID);
    }

    // 855 obf: h.fhv.getSize
    getSize(): number {
        return this.get(field_9492.size);
    }

    // 855 obf: h.fhv._dsi
    method_6446(): boolean {
        return this.get(field_9492.method_6446) === 1;
    }

    // 855 obf: h.fhv._dsj
    method_6447(): boolean {
        return this.get(field_9492.method_6447) === 1;
    }

    // 855 obf: h.fhv._dsl
    method_6448(): boolean {
        return this.get(field_9492.method_6448) === 1;
    }

    // 855 obf: h.fhv._dsn
    method_6449(): boolean {
        return this.get(field_9492.method_6449) === 1;
    }

    // 855 obf: h.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9492.isCubemap) === 1;
    }

    // 855 obf: h.fhv._duy
    method_6426(): number {
        return this.get(field_9492.speedU);
    }

    // 855 obf: h.fhv._duz
    method_6427(): number {
        return this.get(field_9492.speedV);
    }

    // 855 obf: h.fhv._rqs
    method_6702(): boolean {
        return this.get(field_9492.field_8518) === 1;
    }

    // 855 obf: h.fhv._rqt
    method_6703(): boolean {
        return this.get(field_9492.field_8519) === 1;
    }

    // 855 obf: h.fhv._rqu
    method_6704(): boolean {
        return this.get(field_9492.field_8529) === 1;
    }

    // 855 obf: h.fhv._rqw
    method_6705(): boolean {
        return this.get(field_9492.field_8530) === 1;
    }

    // 855 obf: h.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9492.hdr) === 1;
    }

    // 855 obf: h.fhv._dvi
    method_6432(): number {
        return this.get(field_9492.field_8520);
    }

    // 855 obf: h.fhv._dvj
    method_6433(): number {
        return this.get(field_9492.field_8521);
    }

    // 855 obf: h.fhv._rqz
    method_6706(): number {
        return this.get(field_9492.field_8891);
    }

    // 855 obf: h.fhv._hyc
    method_6707(): number {
        return this.get(field_9492.field_8894);
    }

    // 855 obf: h.fhv._rrb
    method_6708(): number {
        return this.get(field_9492.field_8895);
    }

    // 855 obf: h.fhv._rrd
    method_6709(): number {
        return this.get(field_9492.field_8896);
    }

    // 855 obf: h.fhv._rrf
    method_6710(): number {
        return this.get(field_9492.field_8897);
    }

    // 855 obf: h.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9492.facetMode);
    }

    // 855 obf: h.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9492.blendMode);
    }

    // 855 obf: h.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9492.alphaMode);
    }

    // 855 obf: h.fhv._dvu
    method_6439(): number {
        return this.get(field_9492.field_8528);
    }

    // 855 obf: h.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9492.repeatS);
    }

    // 855 obf: h.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9492.repeatT);
    }

    // 855 obf: h.fhv._rrg
    method_6463(): boolean {
        return this.get(field_9492.field_8892) === 1;
    }

    // 855 obf: h.fhv._rrh
    method_6711(): boolean {
        return this.get(field_9492.field_8893) === 1;
    }

    // 855 obf: h.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9492.field_8898) === 1;
    }

    // 855 obf: h.fhv._rrj
    method_6712(): number {
        return this.get(field_9492.field_8899);
    }

    // 855 obf: h.fhv._dwl
    getSaturation(): number {
        return this.get(field_9492.legacyWhiteness);
    }

    // 855 obf: h.fhv._dwk
    getLightness(): number {
        return this.get(field_9492.legacyBrightness);
    }

    // 855 obf: h.fhv._rrl
    method_6713(): boolean {
        return this.get(field_9492.field_8900) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
