import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 858 obf: g.fhv.c
const field_7776 = {
    // 858 obf: g.fhv._dsh
    materialID: {
        type: BufferHeap.field_6762,
        field_6769: -1
    },
    // 858 obf: g.fhv.size
    size: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsi
    method_5258: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsj
    method_5259: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsl
    method_5260: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsn
    method_5261: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dso
    isCubemap: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsv
    speedU: {
        type: BufferHeap.field_6760,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsx
    speedV: {
        type: BufferHeap.field_6760,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsp
    field_6802: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsr
    field_6803: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtr
    field_6813: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtt
    field_6814: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtk
    hdr: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dsz
    field_6804: {
        type: BufferHeap.field_6760,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtb
    field_6805: {
        type: BufferHeap.field_6760,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqd
    field_7175: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtl
    facetMode: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._cyc
    blendMode: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtm
    field_6812: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtn
    repeatS: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dtp
    repeatT: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqf
    field_7176: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqh
    field_7177: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqi
    field_7178: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqj
    field_7179: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rql
    field_7180: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqn
    field_7181: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqo
    field_7182: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqp
    field_7183: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_6763,
        field_6769: 0
    },
    // 858 obf: g.fhv._rqr
    field_7184: {
        type: BufferHeap.field_6763,
        field_6769: 0
    }
};
// 858 obf: g.fhv.a
let field_7777: number | undefined = undefined;

// 858 obf: g.fhv
export class Material {
    // 858 obf: g.fhv._ldc
    readonly field_7047: { field_6759: number; field_6775: number };

    // 858 obf: g.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_7777 === undefined) {
            field_7777 = (BufferHeap.method_5212 as ((arg0: typeof field_7776) => number) & typeof BufferHeap.method_5212)(field_7776);
        }
        if (arg0 !== undefined) {
            this.field_7047 = BufferHeap.method_5211(field_7777) as { field_6759: number; field_6775: number };
            (
                BufferHeap.method_5213 as ((arg0: typeof field_7776, arg1: { field_6759: number; field_6775: number }) => void) &
                    typeof BufferHeap.method_5213
            )(field_7776, this.field_7047);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7047 = BufferHeap.method_5211(arg1.byteLength) as { field_6759: number; field_6775: number };
            (
                BufferHeap.field_6767!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7047.field_6759);
        } else {
            throw new Error('2876 ');
        }
    }

    // 858 obf: g.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_6762 | typeof BufferHeap.field_6763 | typeof BufferHeap.field_6760;

            // 858 obf: g._dcy
            field_6764?: Int32Array | Uint32Array | Float32Array;
            // 858 obf: g._ddl
            field_6759?: number;
        },
        arg1: number
    ): void {
        arg0.field_6764![this.field_7047.field_6759 + arg0.field_6759!] = arg1;
    }

    // 858 obf: g.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_6762 | typeof BufferHeap.field_6763 | typeof BufferHeap.field_6760;

        // 858 obf: g._dcy
        field_6764?: Int32Array | Uint32Array | Float32Array;
        // 858 obf: g._ddl
        field_6759?: number;
    }): number {
        return arg0.field_6764![this.field_7047.field_6759 + arg0.field_6759!];
    }

    // 858 obf: g.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_7776.materialID, arg0.getID());
        this.set(field_7776.size, arg0.getSize());
        this.set(field_7776.method_5258, arg0.method_5232() ? 1 : 0);
        this.set(field_7776.method_5259, arg0.method_5233() ? 1 : 0);
        this.set(field_7776.method_5260, arg0.method_5234() ? 1 : 0);
        this.set(field_7776.method_5261, arg0.method_5235() ? 1 : 0);
        this.set(field_7776.isCubemap, arg0.method_5236() ? 1 : 0);
        this.set(field_7776.speedU, arg0.method_5238() / 64);
        this.set(field_7776.speedV, arg0.method_5239() / 64);
        this.set(field_7776.field_6802, arg0.method_5240() ? 1 : 0);
        this.set(field_7776.field_6803, arg0.method_5241() ? 1 : 0);
        this.set(field_7776.field_6813, arg0.method_5242() ? 1 : 0);
        this.set(field_7776.field_6814, arg0.method_5243() ? 1 : 0);
        this.set(field_7776.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_7776.field_6804, arg0.method_5244());
        this.set(field_7776.field_6805, arg0.method_5245());
        this.set(field_7776.field_7175, ((arg0.method_5246() & 0xffffff) << 8) | ((arg0.method_5246() >> 24) & 255));
        this.set(field_7776.field_7178, ((arg0.method_5247() & 0xffffff) << 8) | ((arg0.method_5247() >> 24) & 255));
        this.set(field_7776.field_7179, ((arg0.method_5248() & 0xffffff) << 8) | ((arg0.method_5248() >> 24) & 255));
        this.set(field_7776.field_7180, ((arg0.method_5249() & 0xffffff) << 8) | ((arg0.method_5249() >> 24) & 255));
        this.set(field_7776.field_7181, ((arg0.method_5250() & 0xffffff) << 8) | ((arg0.method_5250() >> 24) & 255));
        this.set(field_7776.facetMode, arg0.getFacetMode());
        this.set(field_7776.blendMode, arg0.getBlendMode());
        this.set(field_7776.alphaMode, arg0.getAlphaMode());
        this.set(field_7776.field_6812, arg0.method_5251());
        this.set(field_7776.repeatS, arg0.getRepeatS());
        this.set(field_7776.repeatT, arg0.getRepeatT());
        this.set(field_7776.field_7176, arg0.isHighDetail() ? 0 : 1);
        this.set(field_7776.field_7177, 0);
        this.set(field_7776.field_7182, arg0.method_5252() ? 1 : 0);
        this.set(field_7776.field_7183, (ColourUtils.method_5509(arg0.getAverageColour()) << 8) | 255);
        this.set(field_7776.legacyWhiteness, arg0.getSaturation());
        this.set(field_7776.legacyBrightness, arg0.getLightness());
        this.set(field_7776.field_7184, arg0.isLowDetail() ? 1 : 0);
    }

    // 858 obf: g.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_6764!.slice(this.field_7047.field_6759 * 4, this.field_7047.field_6759 * 4 + this.field_7047.field_6775)
        );
    }

    // 858 obf: g.fhv._bjx
    getID(): number {
        return this.get(field_7776.materialID);
    }

    // 858 obf: g.fhv.getSize
    getSize(): number {
        return this.get(field_7776.size);
    }

    // 858 obf: g.fhv._dsi
    method_5258(): boolean {
        return this.get(field_7776.method_5258) === 1;
    }

    // 858 obf: g.fhv._dsj
    method_5259(): boolean {
        return this.get(field_7776.method_5259) === 1;
    }

    // 858 obf: g.fhv._dsl
    method_5260(): boolean {
        return this.get(field_7776.method_5260) === 1;
    }

    // 858 obf: g.fhv._dsn
    method_5261(): boolean {
        return this.get(field_7776.method_5261) === 1;
    }

    // 858 obf: g.fhv._dso
    isCubemap(): boolean {
        return this.get(field_7776.isCubemap) === 1;
    }

    // 858 obf: g.fhv._duy
    method_5238(): number {
        return this.get(field_7776.speedU);
    }

    // 858 obf: g.fhv._duz
    method_5239(): number {
        return this.get(field_7776.speedV);
    }

    // 858 obf: g.fhv._rqs
    method_5514(): boolean {
        return this.get(field_7776.field_6802) === 1;
    }

    // 858 obf: g.fhv._rqt
    method_5515(): boolean {
        return this.get(field_7776.field_6803) === 1;
    }

    // 858 obf: g.fhv._rqu
    method_5516(): boolean {
        return this.get(field_7776.field_6813) === 1;
    }

    // 858 obf: g.fhv._rqw
    method_5517(): boolean {
        return this.get(field_7776.field_6814) === 1;
    }

    // 858 obf: g.fhv._rqy
    isHdr(): boolean {
        return this.get(field_7776.hdr) === 1;
    }

    // 858 obf: g.fhv._dvi
    method_5244(): number {
        return this.get(field_7776.field_6804);
    }

    // 858 obf: g.fhv._dvj
    method_5245(): number {
        return this.get(field_7776.field_6805);
    }

    // 858 obf: g.fhv._rqz
    method_5518(): number {
        return this.get(field_7776.field_7175);
    }

    // 858 obf: g.fhv._hyc
    method_5519(): number {
        return this.get(field_7776.field_7178);
    }

    // 858 obf: g.fhv._rrb
    method_5520(): number {
        return this.get(field_7776.field_7179);
    }

    // 858 obf: g.fhv._rrd
    method_5521(): number {
        return this.get(field_7776.field_7180);
    }

    // 858 obf: g.fhv._rrf
    method_5522(): number {
        return this.get(field_7776.field_7181);
    }

    // 858 obf: g.fhv._dvs
    getFacetMode(): number {
        return this.get(field_7776.facetMode);
    }

    // 858 obf: g.fhv._cyl
    getBlendMode(): number {
        return this.get(field_7776.blendMode);
    }

    // 858 obf: g.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_7776.alphaMode);
    }

    // 858 obf: g.fhv._dvu
    method_5251(): number {
        return this.get(field_7776.field_6812);
    }

    // 858 obf: g.fhv._dvv
    getRepeatS(): number {
        return this.get(field_7776.repeatS);
    }

    // 858 obf: g.fhv._dvw
    getRepeatT(): number {
        return this.get(field_7776.repeatT);
    }

    // 858 obf: g.fhv._rrg
    method_5275(): boolean {
        return this.get(field_7776.field_7176) === 1;
    }

    // 858 obf: g.fhv._rrh
    method_5523(): boolean {
        return this.get(field_7776.field_7177) === 1;
    }

    // 858 obf: g.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_7776.field_7182) === 1;
    }

    // 858 obf: g.fhv._rrj
    method_5524(): number {
        return this.get(field_7776.field_7183);
    }

    // 858 obf: g.fhv._dwl
    getSaturation(): number {
        return this.get(field_7776.legacyWhiteness);
    }

    // 858 obf: g.fhv._dwk
    getLightness(): number {
        return this.get(field_7776.legacyBrightness);
    }

    // 858 obf: g.fhv._rrl
    method_5525(): boolean {
        return this.get(field_7776.field_7184) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
