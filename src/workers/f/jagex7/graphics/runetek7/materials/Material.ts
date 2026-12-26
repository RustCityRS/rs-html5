import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 831 obf: f.fhv.c
const field_9562 = {
    // 831 obf: f.fhv._dsh
    materialID: {
        type: BufferHeap.field_8550,
        field_8557: -1
    },
    // 831 obf: f.fhv.size
    size: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsi
    method_6434: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsj
    method_6435: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsl
    method_6436: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsn
    method_6437: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsv
    speedU: {
        type: BufferHeap.field_8548,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsx
    speedV: {
        type: BufferHeap.field_8548,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsp
    field_8590: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsr
    field_8591: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtr
    field_8601: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtt
    field_8602: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtk
    hdr: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dsz
    field_8592: {
        type: BufferHeap.field_8548,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtb
    field_8593: {
        type: BufferHeap.field_8548,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqd
    field_8961: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dbz
    blendMode: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtm
    field_8600: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqf
    field_8962: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqh
    field_8963: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqi
    field_8964: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqj
    field_8965: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rql
    field_8966: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqn
    field_8967: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqo
    field_8968: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqp
    field_8969: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8551,
        field_8557: 0
    },
    // 831 obf: f.fhv._rqr
    field_8970: {
        type: BufferHeap.field_8551,
        field_8557: 0
    }
};
// 831 obf: f.fhv.a
let field_9563: number | undefined = undefined;

// 831 obf: f.fhv
export class Material {
    // 831 obf: f.fhv._ldc
    readonly field_8833: { field_8547: number; field_8563: number };

    // 831 obf: f.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9563 === undefined) {
            field_9563 = (BufferHeap.method_6388 as ((arg0: typeof field_9562) => number) & typeof BufferHeap.method_6388)(field_9562);
        }
        if (arg0 !== undefined) {
            this.field_8833 = BufferHeap.method_6387(field_9563) as { field_8547: number; field_8563: number };
            (
                BufferHeap.method_6389 as ((arg0: typeof field_9562, arg1: { field_8547: number; field_8563: number }) => void) &
                    typeof BufferHeap.method_6389
            )(field_9562, this.field_8833);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8833 = BufferHeap.method_6387(arg1.byteLength) as { field_8547: number; field_8563: number };
            (
                BufferHeap.field_8555!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8833.field_8547);
        } else {
            throw new Error('2876 ');
        }
    }

    // 831 obf: f.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8550 | typeof BufferHeap.field_8551 | typeof BufferHeap.field_8548;

            // 831 obf: f._dcy
            field_8552?: Int32Array | Uint32Array | Float32Array;
            // 831 obf: f._ddl
            field_8547?: number;
        },
        arg1: number
    ): void {
        arg0.field_8552![this.field_8833.field_8547 + arg0.field_8547!] = arg1;
    }

    // 831 obf: f.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8550 | typeof BufferHeap.field_8551 | typeof BufferHeap.field_8548;

        // 831 obf: f._dcy
        field_8552?: Int32Array | Uint32Array | Float32Array;
        // 831 obf: f._ddl
        field_8547?: number;
    }): number {
        return arg0.field_8552![this.field_8833.field_8547 + arg0.field_8547!];
    }

    // 831 obf: f.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9562.materialID, arg0.getID());
        this.set(field_9562.size, arg0.getSize());
        this.set(field_9562.method_6434, arg0.method_6408() ? 1 : 0);
        this.set(field_9562.method_6435, arg0.method_6409() ? 1 : 0);
        this.set(field_9562.method_6436, arg0.method_6410() ? 1 : 0);
        this.set(field_9562.method_6437, arg0.method_6411() ? 1 : 0);
        this.set(field_9562.isCubemap, arg0.method_6412() ? 1 : 0);
        this.set(field_9562.speedU, arg0.method_6414() / 64);
        this.set(field_9562.speedV, arg0.method_6415() / 64);
        this.set(field_9562.field_8590, arg0.method_6416() ? 1 : 0);
        this.set(field_9562.field_8591, arg0.method_6417() ? 1 : 0);
        this.set(field_9562.field_8601, arg0.method_6418() ? 1 : 0);
        this.set(field_9562.field_8602, arg0.method_6419() ? 1 : 0);
        this.set(field_9562.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9562.field_8592, arg0.method_6420());
        this.set(field_9562.field_8593, arg0.method_6421());
        this.set(field_9562.field_8961, ((arg0.method_6422() & 0xffffff) << 8) | ((arg0.method_6422() >> 24) & 255));
        this.set(field_9562.field_8964, ((arg0.method_6423() & 0xffffff) << 8) | ((arg0.method_6423() >> 24) & 255));
        this.set(field_9562.field_8965, ((arg0.method_6424() & 0xffffff) << 8) | ((arg0.method_6424() >> 24) & 255));
        this.set(field_9562.field_8966, ((arg0.method_6425() & 0xffffff) << 8) | ((arg0.method_6425() >> 24) & 255));
        this.set(field_9562.field_8967, ((arg0.method_6426() & 0xffffff) << 8) | ((arg0.method_6426() >> 24) & 255));
        this.set(field_9562.facetMode, arg0.getFacetMode());
        this.set(field_9562.blendMode, arg0.getBlendMode());
        this.set(field_9562.alphaMode, arg0.getAlphaMode());
        this.set(field_9562.field_8600, arg0.method_6427());
        this.set(field_9562.repeatS, arg0.getRepeatS());
        this.set(field_9562.repeatT, arg0.getRepeatT());
        this.set(field_9562.field_8962, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9562.field_8963, 0);
        this.set(field_9562.field_8968, arg0.method_6428() ? 1 : 0);
        this.set(field_9562.field_8969, (ColourUtils.method_6684(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9562.legacyWhiteness, arg0.getSaturation());
        this.set(field_9562.legacyBrightness, arg0.getLightness());
        this.set(field_9562.field_8970, arg0.isLowDetail() ? 1 : 0);
    }

    // 831 obf: f.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8552!.slice(this.field_8833.field_8547 * 4, this.field_8833.field_8547 * 4 + this.field_8833.field_8563)
        );
    }

    // 831 obf: f.fhv._bjx
    getID(): number {
        return this.get(field_9562.materialID);
    }

    // 831 obf: f.fhv.getSize
    getSize(): number {
        return this.get(field_9562.size);
    }

    // 831 obf: f.fhv._dsi
    method_6434(): boolean {
        return this.get(field_9562.method_6434) === 1;
    }

    // 831 obf: f.fhv._dsj
    method_6435(): boolean {
        return this.get(field_9562.method_6435) === 1;
    }

    // 831 obf: f.fhv._dsl
    method_6436(): boolean {
        return this.get(field_9562.method_6436) === 1;
    }

    // 831 obf: f.fhv._dsn
    method_6437(): boolean {
        return this.get(field_9562.method_6437) === 1;
    }

    // 831 obf: f.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9562.isCubemap) === 1;
    }

    // 831 obf: f.fhv._duy
    method_6414(): number {
        return this.get(field_9562.speedU);
    }

    // 831 obf: f.fhv._duz
    method_6415(): number {
        return this.get(field_9562.speedV);
    }

    // 831 obf: f.fhv._rqs
    method_6689(): boolean {
        return this.get(field_9562.field_8590) === 1;
    }

    // 831 obf: f.fhv._rqt
    method_6690(): boolean {
        return this.get(field_9562.field_8591) === 1;
    }

    // 831 obf: f.fhv._rqu
    method_6691(): boolean {
        return this.get(field_9562.field_8601) === 1;
    }

    // 831 obf: f.fhv._rqw
    method_6692(): boolean {
        return this.get(field_9562.field_8602) === 1;
    }

    // 831 obf: f.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9562.hdr) === 1;
    }

    // 831 obf: f.fhv._dvi
    method_6420(): number {
        return this.get(field_9562.field_8592);
    }

    // 831 obf: f.fhv._dvj
    method_6421(): number {
        return this.get(field_9562.field_8593);
    }

    // 831 obf: f.fhv._rqz
    method_6693(): number {
        return this.get(field_9562.field_8961);
    }

    // 831 obf: f.fhv._hyc
    method_6694(): number {
        return this.get(field_9562.field_8964);
    }

    // 831 obf: f.fhv._rrb
    method_6695(): number {
        return this.get(field_9562.field_8965);
    }

    // 831 obf: f.fhv._rrd
    method_6696(): number {
        return this.get(field_9562.field_8966);
    }

    // 831 obf: f.fhv._rrf
    method_6697(): number {
        return this.get(field_9562.field_8967);
    }

    // 831 obf: f.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9562.facetMode);
    }

    // 831 obf: f.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9562.blendMode);
    }

    // 831 obf: f.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9562.alphaMode);
    }

    // 831 obf: f.fhv._dvu
    method_6427(): number {
        return this.get(field_9562.field_8600);
    }

    // 831 obf: f.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9562.repeatS);
    }

    // 831 obf: f.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9562.repeatT);
    }

    // 831 obf: f.fhv._rrg
    method_6451(): boolean {
        return this.get(field_9562.field_8962) === 1;
    }

    // 831 obf: f.fhv._rrh
    method_6698(): boolean {
        return this.get(field_9562.field_8963) === 1;
    }

    // 831 obf: f.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9562.field_8968) === 1;
    }

    // 831 obf: f.fhv._rrj
    method_6699(): number {
        return this.get(field_9562.field_8969);
    }

    // 831 obf: f.fhv._dwl
    getSaturation(): number {
        return this.get(field_9562.legacyWhiteness);
    }

    // 831 obf: f.fhv._dwk
    getLightness(): number {
        return this.get(field_9562.legacyBrightness);
    }

    // 831 obf: f.fhv._rrl
    method_6700(): boolean {
        return this.get(field_9562.field_8970) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
