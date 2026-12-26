import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 854 obf: g.fhv.c
const field_9498 = {
    // 854 obf: g.fhv._dsh
    materialID: {
        type: BufferHeap.field_8486,
        field_8493: -1
    },
    // 854 obf: g.fhv.size
    size: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsi
    method_6441: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsj
    method_6442: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsl
    method_6443: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsn
    method_6444: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsv
    speedU: {
        type: BufferHeap.field_8484,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsx
    speedV: {
        type: BufferHeap.field_8484,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsp
    field_8526: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsr
    field_8527: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtr
    field_8537: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtt
    field_8538: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtk
    hdr: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dsz
    field_8528: {
        type: BufferHeap.field_8484,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtb
    field_8529: {
        type: BufferHeap.field_8484,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqd
    field_8897: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dbe
    blendMode: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtm
    field_8536: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqf
    field_8898: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqh
    field_8899: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqi
    field_8900: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqj
    field_8901: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rql
    field_8902: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqn
    field_8903: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqo
    field_8904: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqp
    field_8905: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8487,
        field_8493: 0
    },
    // 854 obf: g.fhv._rqr
    field_8906: {
        type: BufferHeap.field_8487,
        field_8493: 0
    }
};
// 854 obf: g.fhv.a
let field_9499: number | undefined = undefined;

// 854 obf: g.fhv
export class Material {
    // 854 obf: g.fhv._ldc
    readonly field_8769: { field_8483: number; field_8499: number };

    // 854 obf: g.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9499 === undefined) {
            field_9499 = (BufferHeap.method_6395 as ((arg0: typeof field_9498) => number) & typeof BufferHeap.method_6395)(field_9498);
        }
        if (arg0 !== undefined) {
            this.field_8769 = BufferHeap.method_6394(field_9499) as { field_8483: number; field_8499: number };
            (
                BufferHeap.method_6396 as ((arg0: typeof field_9498, arg1: { field_8483: number; field_8499: number }) => void) &
                    typeof BufferHeap.method_6396
            )(field_9498, this.field_8769);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8769 = BufferHeap.method_6394(arg1.byteLength) as { field_8483: number; field_8499: number };
            (
                BufferHeap.field_8491!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8769.field_8483);
        } else {
            throw new Error('2876 ');
        }
    }

    // 854 obf: g.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8486 | typeof BufferHeap.field_8487 | typeof BufferHeap.field_8484;

            // 854 obf: g._dcy
            field_8488?: Int32Array | Uint32Array | Float32Array;
            // 854 obf: g._ddl
            field_8483?: number;
        },
        arg1: number
    ): void {
        arg0.field_8488![this.field_8769.field_8483 + arg0.field_8483!] = arg1;
    }

    // 854 obf: g.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8486 | typeof BufferHeap.field_8487 | typeof BufferHeap.field_8484;

        // 854 obf: g._dcy
        field_8488?: Int32Array | Uint32Array | Float32Array;
        // 854 obf: g._ddl
        field_8483?: number;
    }): number {
        return arg0.field_8488![this.field_8769.field_8483 + arg0.field_8483!];
    }

    // 854 obf: g.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9498.materialID, arg0.getID());
        this.set(field_9498.size, arg0.getSize());
        this.set(field_9498.method_6441, arg0.method_6415() ? 1 : 0);
        this.set(field_9498.method_6442, arg0.method_6416() ? 1 : 0);
        this.set(field_9498.method_6443, arg0.method_6417() ? 1 : 0);
        this.set(field_9498.method_6444, arg0.method_6418() ? 1 : 0);
        this.set(field_9498.isCubemap, arg0.method_6419() ? 1 : 0);
        this.set(field_9498.speedU, arg0.method_6421() / 64);
        this.set(field_9498.speedV, arg0.method_6422() / 64);
        this.set(field_9498.field_8526, arg0.method_6423() ? 1 : 0);
        this.set(field_9498.field_8527, arg0.method_6424() ? 1 : 0);
        this.set(field_9498.field_8537, arg0.method_6425() ? 1 : 0);
        this.set(field_9498.field_8538, arg0.method_6426() ? 1 : 0);
        this.set(field_9498.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9498.field_8528, arg0.method_6427());
        this.set(field_9498.field_8529, arg0.method_6428());
        this.set(field_9498.field_8897, ((arg0.method_6429() & 0xffffff) << 8) | ((arg0.method_6429() >> 24) & 255));
        this.set(field_9498.field_8900, ((arg0.method_6430() & 0xffffff) << 8) | ((arg0.method_6430() >> 24) & 255));
        this.set(field_9498.field_8901, ((arg0.method_6431() & 0xffffff) << 8) | ((arg0.method_6431() >> 24) & 255));
        this.set(field_9498.field_8902, ((arg0.method_6432() & 0xffffff) << 8) | ((arg0.method_6432() >> 24) & 255));
        this.set(field_9498.field_8903, ((arg0.method_6433() & 0xffffff) << 8) | ((arg0.method_6433() >> 24) & 255));
        this.set(field_9498.facetMode, arg0.getFacetMode());
        this.set(field_9498.blendMode, arg0.getBlendMode());
        this.set(field_9498.alphaMode, arg0.getAlphaMode());
        this.set(field_9498.field_8536, arg0.method_6434());
        this.set(field_9498.repeatS, arg0.getRepeatS());
        this.set(field_9498.repeatT, arg0.getRepeatT());
        this.set(field_9498.field_8898, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9498.field_8899, 0);
        this.set(field_9498.field_8904, arg0.method_6435() ? 1 : 0);
        this.set(field_9498.field_8905, (ColourUtils.method_6692(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9498.legacyWhiteness, arg0.getSaturation());
        this.set(field_9498.legacyBrightness, arg0.getLightness());
        this.set(field_9498.field_8906, arg0.isLowDetail() ? 1 : 0);
    }

    // 854 obf: g.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8488!.slice(this.field_8769.field_8483 * 4, this.field_8769.field_8483 * 4 + this.field_8769.field_8499)
        );
    }

    // 854 obf: g.fhv._bjx
    getID(): number {
        return this.get(field_9498.materialID);
    }

    // 854 obf: g.fhv.getSize
    getSize(): number {
        return this.get(field_9498.size);
    }

    // 854 obf: g.fhv._dsi
    method_6441(): boolean {
        return this.get(field_9498.method_6441) === 1;
    }

    // 854 obf: g.fhv._dsj
    method_6442(): boolean {
        return this.get(field_9498.method_6442) === 1;
    }

    // 854 obf: g.fhv._dsl
    method_6443(): boolean {
        return this.get(field_9498.method_6443) === 1;
    }

    // 854 obf: g.fhv._dsn
    method_6444(): boolean {
        return this.get(field_9498.method_6444) === 1;
    }

    // 854 obf: g.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9498.isCubemap) === 1;
    }

    // 854 obf: g.fhv._duy
    method_6421(): number {
        return this.get(field_9498.speedU);
    }

    // 854 obf: g.fhv._duz
    method_6422(): number {
        return this.get(field_9498.speedV);
    }

    // 854 obf: g.fhv._rqs
    method_6697(): boolean {
        return this.get(field_9498.field_8526) === 1;
    }

    // 854 obf: g.fhv._rqt
    method_6698(): boolean {
        return this.get(field_9498.field_8527) === 1;
    }

    // 854 obf: g.fhv._rqu
    method_6699(): boolean {
        return this.get(field_9498.field_8537) === 1;
    }

    // 854 obf: g.fhv._rqw
    method_6700(): boolean {
        return this.get(field_9498.field_8538) === 1;
    }

    // 854 obf: g.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9498.hdr) === 1;
    }

    // 854 obf: g.fhv._dvi
    method_6427(): number {
        return this.get(field_9498.field_8528);
    }

    // 854 obf: g.fhv._dvj
    method_6428(): number {
        return this.get(field_9498.field_8529);
    }

    // 854 obf: g.fhv._rqz
    method_6701(): number {
        return this.get(field_9498.field_8897);
    }

    // 854 obf: g.fhv._hyc
    method_6702(): number {
        return this.get(field_9498.field_8900);
    }

    // 854 obf: g.fhv._rrb
    method_6703(): number {
        return this.get(field_9498.field_8901);
    }

    // 854 obf: g.fhv._rrd
    method_6704(): number {
        return this.get(field_9498.field_8902);
    }

    // 854 obf: g.fhv._rrf
    method_6705(): number {
        return this.get(field_9498.field_8903);
    }

    // 854 obf: g.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9498.facetMode);
    }

    // 854 obf: g.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9498.blendMode);
    }

    // 854 obf: g.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9498.alphaMode);
    }

    // 854 obf: g.fhv._dvu
    method_6434(): number {
        return this.get(field_9498.field_8536);
    }

    // 854 obf: g.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9498.repeatS);
    }

    // 854 obf: g.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9498.repeatT);
    }

    // 854 obf: g.fhv._rrg
    method_6458(): boolean {
        return this.get(field_9498.field_8898) === 1;
    }

    // 854 obf: g.fhv._rrh
    method_6706(): boolean {
        return this.get(field_9498.field_8899) === 1;
    }

    // 854 obf: g.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9498.field_8904) === 1;
    }

    // 854 obf: g.fhv._rrj
    method_6707(): number {
        return this.get(field_9498.field_8905);
    }

    // 854 obf: g.fhv._dwl
    getSaturation(): number {
        return this.get(field_9498.legacyWhiteness);
    }

    // 854 obf: g.fhv._dwk
    getLightness(): number {
        return this.get(field_9498.legacyBrightness);
    }

    // 854 obf: g.fhv._rrl
    method_6708(): boolean {
        return this.get(field_9498.field_8906) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
