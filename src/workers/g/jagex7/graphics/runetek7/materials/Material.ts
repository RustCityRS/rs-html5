import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 822 obf: g.fhv.c
const field_9519 = {
    // 822 obf: g.fhv._dsh
    materialID: {
        type: BufferHeap.field_8506,
        field_8513: -1
    },
    // 822 obf: g.fhv.size
    size: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsi
    method_6457: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsj
    method_6458: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsl
    method_6459: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsn
    method_6460: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsv
    speedU: {
        type: BufferHeap.field_8504,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsx
    speedV: {
        type: BufferHeap.field_8504,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsp
    field_8546: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsr
    field_8547: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtr
    field_8557: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtt
    field_8558: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtk
    hdr: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dsz
    field_8548: {
        type: BufferHeap.field_8504,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtb
    field_8549: {
        type: BufferHeap.field_8504,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqd
    field_8918: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dbx
    blendMode: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtm
    field_8556: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqf
    field_8919: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqh
    field_8920: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqi
    field_8921: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqj
    field_8922: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rql
    field_8923: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqn
    field_8924: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqo
    field_8925: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqp
    field_8926: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8507,
        field_8513: 0
    },
    // 822 obf: g.fhv._rqr
    field_8927: {
        type: BufferHeap.field_8507,
        field_8513: 0
    }
};
// 822 obf: g.fhv.a
let field_9520: number | undefined = undefined;

// 822 obf: g.fhv
export class Material {
    // 822 obf: g.fhv._ldc
    readonly field_8790: { field_8503: number; field_8519: number };

    // 822 obf: g.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9520 === undefined) {
            field_9520 = (BufferHeap.method_6411 as ((arg0: typeof field_9519) => number) & typeof BufferHeap.method_6411)(field_9519);
        }
        if (arg0 !== undefined) {
            this.field_8790 = BufferHeap.method_6410(field_9520) as { field_8503: number; field_8519: number };
            (
                BufferHeap.method_6412 as ((arg0: typeof field_9519, arg1: { field_8503: number; field_8519: number }) => void) &
                    typeof BufferHeap.method_6412
            )(field_9519, this.field_8790);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8790 = BufferHeap.method_6410(arg1.byteLength) as { field_8503: number; field_8519: number };
            (
                BufferHeap.field_8511!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8790.field_8503);
        } else {
            throw new Error('2876 ');
        }
    }

    // 822 obf: g.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8506 | typeof BufferHeap.field_8507 | typeof BufferHeap.field_8504;

            // 822 obf: g._dcy
            field_8508?: Int32Array | Uint32Array | Float32Array;
            // 822 obf: g._ddl
            field_8503?: number;
        },
        arg1: number
    ): void {
        arg0.field_8508![this.field_8790.field_8503 + arg0.field_8503!] = arg1;
    }

    // 822 obf: g.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8506 | typeof BufferHeap.field_8507 | typeof BufferHeap.field_8504;

        // 822 obf: g._dcy
        field_8508?: Int32Array | Uint32Array | Float32Array;
        // 822 obf: g._ddl
        field_8503?: number;
    }): number {
        return arg0.field_8508![this.field_8790.field_8503 + arg0.field_8503!];
    }

    // 822 obf: g.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9519.materialID, arg0.getID());
        this.set(field_9519.size, arg0.getSize());
        this.set(field_9519.method_6457, arg0.method_6431() ? 1 : 0);
        this.set(field_9519.method_6458, arg0.method_6432() ? 1 : 0);
        this.set(field_9519.method_6459, arg0.method_6433() ? 1 : 0);
        this.set(field_9519.method_6460, arg0.method_6434() ? 1 : 0);
        this.set(field_9519.isCubemap, arg0.method_6435() ? 1 : 0);
        this.set(field_9519.speedU, arg0.method_6437() / 64);
        this.set(field_9519.speedV, arg0.method_6438() / 64);
        this.set(field_9519.field_8546, arg0.method_6439() ? 1 : 0);
        this.set(field_9519.field_8547, arg0.method_6440() ? 1 : 0);
        this.set(field_9519.field_8557, arg0.method_6441() ? 1 : 0);
        this.set(field_9519.field_8558, arg0.method_6442() ? 1 : 0);
        this.set(field_9519.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9519.field_8548, arg0.method_6443());
        this.set(field_9519.field_8549, arg0.method_6444());
        this.set(field_9519.field_8918, ((arg0.method_6445() & 0xffffff) << 8) | ((arg0.method_6445() >> 24) & 255));
        this.set(field_9519.field_8921, ((arg0.method_6446() & 0xffffff) << 8) | ((arg0.method_6446() >> 24) & 255));
        this.set(field_9519.field_8922, ((arg0.method_6447() & 0xffffff) << 8) | ((arg0.method_6447() >> 24) & 255));
        this.set(field_9519.field_8923, ((arg0.method_6448() & 0xffffff) << 8) | ((arg0.method_6448() >> 24) & 255));
        this.set(field_9519.field_8924, ((arg0.method_6449() & 0xffffff) << 8) | ((arg0.method_6449() >> 24) & 255));
        this.set(field_9519.facetMode, arg0.getFacetMode());
        this.set(field_9519.blendMode, arg0.getBlendMode());
        this.set(field_9519.alphaMode, arg0.getAlphaMode());
        this.set(field_9519.field_8556, arg0.method_6450());
        this.set(field_9519.repeatS, arg0.getRepeatS());
        this.set(field_9519.repeatT, arg0.getRepeatT());
        this.set(field_9519.field_8919, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9519.field_8920, 0);
        this.set(field_9519.field_8925, arg0.method_6451() ? 1 : 0);
        this.set(field_9519.field_8926, (ColourUtils.method_6708(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9519.legacyWhiteness, arg0.getSaturation());
        this.set(field_9519.legacyBrightness, arg0.getLightness());
        this.set(field_9519.field_8927, arg0.isLowDetail() ? 1 : 0);
    }

    // 822 obf: g.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8508!.slice(this.field_8790.field_8503 * 4, this.field_8790.field_8503 * 4 + this.field_8790.field_8519)
        );
    }

    // 822 obf: g.fhv._bjx
    getID(): number {
        return this.get(field_9519.materialID);
    }

    // 822 obf: g.fhv.getSize
    getSize(): number {
        return this.get(field_9519.size);
    }

    // 822 obf: g.fhv._dsi
    method_6457(): boolean {
        return this.get(field_9519.method_6457) === 1;
    }

    // 822 obf: g.fhv._dsj
    method_6458(): boolean {
        return this.get(field_9519.method_6458) === 1;
    }

    // 822 obf: g.fhv._dsl
    method_6459(): boolean {
        return this.get(field_9519.method_6459) === 1;
    }

    // 822 obf: g.fhv._dsn
    method_6460(): boolean {
        return this.get(field_9519.method_6460) === 1;
    }

    // 822 obf: g.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9519.isCubemap) === 1;
    }

    // 822 obf: g.fhv._duy
    method_6437(): number {
        return this.get(field_9519.speedU);
    }

    // 822 obf: g.fhv._duz
    method_6438(): number {
        return this.get(field_9519.speedV);
    }

    // 822 obf: g.fhv._rqs
    method_6713(): boolean {
        return this.get(field_9519.field_8546) === 1;
    }

    // 822 obf: g.fhv._rqt
    method_6714(): boolean {
        return this.get(field_9519.field_8547) === 1;
    }

    // 822 obf: g.fhv._rqu
    method_6715(): boolean {
        return this.get(field_9519.field_8557) === 1;
    }

    // 822 obf: g.fhv._rqw
    method_6716(): boolean {
        return this.get(field_9519.field_8558) === 1;
    }

    // 822 obf: g.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9519.hdr) === 1;
    }

    // 822 obf: g.fhv._dvi
    method_6443(): number {
        return this.get(field_9519.field_8548);
    }

    // 822 obf: g.fhv._dvj
    method_6444(): number {
        return this.get(field_9519.field_8549);
    }

    // 822 obf: g.fhv._rqz
    method_6717(): number {
        return this.get(field_9519.field_8918);
    }

    // 822 obf: g.fhv._hyc
    method_6718(): number {
        return this.get(field_9519.field_8921);
    }

    // 822 obf: g.fhv._rrb
    method_6719(): number {
        return this.get(field_9519.field_8922);
    }

    // 822 obf: g.fhv._rrd
    method_6720(): number {
        return this.get(field_9519.field_8923);
    }

    // 822 obf: g.fhv._rrf
    method_6721(): number {
        return this.get(field_9519.field_8924);
    }

    // 822 obf: g.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9519.facetMode);
    }

    // 822 obf: g.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9519.blendMode);
    }

    // 822 obf: g.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9519.alphaMode);
    }

    // 822 obf: g.fhv._dvu
    method_6450(): number {
        return this.get(field_9519.field_8556);
    }

    // 822 obf: g.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9519.repeatS);
    }

    // 822 obf: g.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9519.repeatT);
    }

    // 822 obf: g.fhv._rrg
    method_6474(): boolean {
        return this.get(field_9519.field_8919) === 1;
    }

    // 822 obf: g.fhv._rrh
    method_6722(): boolean {
        return this.get(field_9519.field_8920) === 1;
    }

    // 822 obf: g.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9519.field_8925) === 1;
    }

    // 822 obf: g.fhv._rrj
    method_6723(): number {
        return this.get(field_9519.field_8926);
    }

    // 822 obf: g.fhv._dwl
    getSaturation(): number {
        return this.get(field_9519.legacyWhiteness);
    }

    // 822 obf: g.fhv._dwk
    getLightness(): number {
        return this.get(field_9519.legacyBrightness);
    }

    // 822 obf: g.fhv._rrl
    method_6724(): boolean {
        return this.get(field_9519.field_8927) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
