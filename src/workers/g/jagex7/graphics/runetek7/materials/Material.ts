import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 780 obf: g.fhv.c
const field_9150 = {
    // 780 obf: g.fhv._dsh
    materialID: {
        type: BufferHeap.field_8142,
        field_8149: -1
    },
    // 780 obf: g.fhv.size
    size: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsi
    method_6191: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsj
    method_6192: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsl
    method_6193: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsn
    method_6194: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsv
    speedU: {
        type: BufferHeap.field_8140,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsx
    speedV: {
        type: BufferHeap.field_8140,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsp
    field_8182: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsr
    field_8183: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtr
    field_8193: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtt
    field_8194: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtk
    hdr: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dsz
    field_8184: {
        type: BufferHeap.field_8140,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtb
    field_8185: {
        type: BufferHeap.field_8140,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqd
    field_8555: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._czy
    blendMode: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtm
    field_8192: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqf
    field_8556: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqh
    field_8557: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqi
    field_8558: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqj
    field_8559: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rql
    field_8560: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqn
    field_8561: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqo
    field_8562: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqp
    field_8563: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8143,
        field_8149: 0
    },
    // 780 obf: g.fhv._rqr
    field_8564: {
        type: BufferHeap.field_8143,
        field_8149: 0
    }
};
// 780 obf: g.fhv.a
let field_9151: number | undefined = undefined;

// 780 obf: g.fhv
export class Material {
    // 780 obf: g.fhv._ldc
    readonly field_8427: { field_8139: number; field_8155: number };

    // 780 obf: g.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9151 === undefined) {
            field_9151 = (BufferHeap.method_6145 as ((arg0: typeof field_9150) => number) & typeof BufferHeap.method_6145)(field_9150);
        }
        if (arg0 !== undefined) {
            this.field_8427 = BufferHeap.method_6144(field_9151) as { field_8139: number; field_8155: number };
            (
                BufferHeap.method_6146 as ((arg0: typeof field_9150, arg1: { field_8139: number; field_8155: number }) => void) &
                    typeof BufferHeap.method_6146
            )(field_9150, this.field_8427);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8427 = BufferHeap.method_6144(arg1.byteLength) as { field_8139: number; field_8155: number };
            (
                BufferHeap.field_8147!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8427.field_8139);
        } else {
            throw new Error('2876 ');
        }
    }

    // 780 obf: g.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8142 | typeof BufferHeap.field_8143 | typeof BufferHeap.field_8140;

            // 780 obf: g._dcy
            field_8144?: Int32Array | Uint32Array | Float32Array;
            // 780 obf: g._ddl
            field_8139?: number;
        },
        arg1: number
    ): void {
        arg0.field_8144![this.field_8427.field_8139 + arg0.field_8139!] = arg1;
    }

    // 780 obf: g.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8142 | typeof BufferHeap.field_8143 | typeof BufferHeap.field_8140;

        // 780 obf: g._dcy
        field_8144?: Int32Array | Uint32Array | Float32Array;
        // 780 obf: g._ddl
        field_8139?: number;
    }): number {
        return arg0.field_8144![this.field_8427.field_8139 + arg0.field_8139!];
    }

    // 780 obf: g.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9150.materialID, arg0.getID());
        this.set(field_9150.size, arg0.getSize());
        this.set(field_9150.method_6191, arg0.method_6165() ? 1 : 0);
        this.set(field_9150.method_6192, arg0.method_6166() ? 1 : 0);
        this.set(field_9150.method_6193, arg0.method_6167() ? 1 : 0);
        this.set(field_9150.method_6194, arg0.method_6168() ? 1 : 0);
        this.set(field_9150.isCubemap, arg0.method_6169() ? 1 : 0);
        this.set(field_9150.speedU, arg0.method_6171() / 64);
        this.set(field_9150.speedV, arg0.method_6172() / 64);
        this.set(field_9150.field_8182, arg0.method_6173() ? 1 : 0);
        this.set(field_9150.field_8183, arg0.method_6174() ? 1 : 0);
        this.set(field_9150.field_8193, arg0.method_6175() ? 1 : 0);
        this.set(field_9150.field_8194, arg0.method_6176() ? 1 : 0);
        this.set(field_9150.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9150.field_8184, arg0.method_6177());
        this.set(field_9150.field_8185, arg0.method_6178());
        this.set(field_9150.field_8555, ((arg0.method_6179() & 0xffffff) << 8) | ((arg0.method_6179() >> 24) & 255));
        this.set(field_9150.field_8558, ((arg0.method_6180() & 0xffffff) << 8) | ((arg0.method_6180() >> 24) & 255));
        this.set(field_9150.field_8559, ((arg0.method_6181() & 0xffffff) << 8) | ((arg0.method_6181() >> 24) & 255));
        this.set(field_9150.field_8560, ((arg0.method_6182() & 0xffffff) << 8) | ((arg0.method_6182() >> 24) & 255));
        this.set(field_9150.field_8561, ((arg0.method_6183() & 0xffffff) << 8) | ((arg0.method_6183() >> 24) & 255));
        this.set(field_9150.facetMode, arg0.getFacetMode());
        this.set(field_9150.blendMode, arg0.getBlendMode());
        this.set(field_9150.alphaMode, arg0.getAlphaMode());
        this.set(field_9150.field_8192, arg0.method_6184());
        this.set(field_9150.repeatS, arg0.getRepeatS());
        this.set(field_9150.repeatT, arg0.getRepeatT());
        this.set(field_9150.field_8556, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9150.field_8557, 0);
        this.set(field_9150.field_8562, arg0.method_6185() ? 1 : 0);
        this.set(field_9150.field_8563, (ColourUtils.method_6442(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9150.legacyWhiteness, arg0.getSaturation());
        this.set(field_9150.legacyBrightness, arg0.getLightness());
        this.set(field_9150.field_8564, arg0.isLowDetail() ? 1 : 0);
    }

    // 780 obf: g.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8144!.slice(this.field_8427.field_8139 * 4, this.field_8427.field_8139 * 4 + this.field_8427.field_8155)
        );
    }

    // 780 obf: g.fhv._bjx
    getID(): number {
        return this.get(field_9150.materialID);
    }

    // 780 obf: g.fhv.getSize
    getSize(): number {
        return this.get(field_9150.size);
    }

    // 780 obf: g.fhv._dsi
    method_6191(): boolean {
        return this.get(field_9150.method_6191) === 1;
    }

    // 780 obf: g.fhv._dsj
    method_6192(): boolean {
        return this.get(field_9150.method_6192) === 1;
    }

    // 780 obf: g.fhv._dsl
    method_6193(): boolean {
        return this.get(field_9150.method_6193) === 1;
    }

    // 780 obf: g.fhv._dsn
    method_6194(): boolean {
        return this.get(field_9150.method_6194) === 1;
    }

    // 780 obf: g.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9150.isCubemap) === 1;
    }

    // 780 obf: g.fhv._duy
    method_6171(): number {
        return this.get(field_9150.speedU);
    }

    // 780 obf: g.fhv._duz
    method_6172(): number {
        return this.get(field_9150.speedV);
    }

    // 780 obf: g.fhv._rqs
    method_6447(): boolean {
        return this.get(field_9150.field_8182) === 1;
    }

    // 780 obf: g.fhv._rqt
    method_6448(): boolean {
        return this.get(field_9150.field_8183) === 1;
    }

    // 780 obf: g.fhv._rqu
    method_6449(): boolean {
        return this.get(field_9150.field_8193) === 1;
    }

    // 780 obf: g.fhv._rqw
    method_6450(): boolean {
        return this.get(field_9150.field_8194) === 1;
    }

    // 780 obf: g.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9150.hdr) === 1;
    }

    // 780 obf: g.fhv._dvi
    method_6177(): number {
        return this.get(field_9150.field_8184);
    }

    // 780 obf: g.fhv._dvj
    method_6178(): number {
        return this.get(field_9150.field_8185);
    }

    // 780 obf: g.fhv._rqz
    method_6451(): number {
        return this.get(field_9150.field_8555);
    }

    // 780 obf: g.fhv._hyc
    method_6452(): number {
        return this.get(field_9150.field_8558);
    }

    // 780 obf: g.fhv._rrb
    method_6453(): number {
        return this.get(field_9150.field_8559);
    }

    // 780 obf: g.fhv._rrd
    method_6454(): number {
        return this.get(field_9150.field_8560);
    }

    // 780 obf: g.fhv._rrf
    method_6455(): number {
        return this.get(field_9150.field_8561);
    }

    // 780 obf: g.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9150.facetMode);
    }

    // 780 obf: g.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9150.blendMode);
    }

    // 780 obf: g.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9150.alphaMode);
    }

    // 780 obf: g.fhv._dvu
    method_6184(): number {
        return this.get(field_9150.field_8192);
    }

    // 780 obf: g.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9150.repeatS);
    }

    // 780 obf: g.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9150.repeatT);
    }

    // 780 obf: g.fhv._rrg
    method_6208(): boolean {
        return this.get(field_9150.field_8556) === 1;
    }

    // 780 obf: g.fhv._rrh
    method_6456(): boolean {
        return this.get(field_9150.field_8557) === 1;
    }

    // 780 obf: g.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9150.field_8562) === 1;
    }

    // 780 obf: g.fhv._rrj
    method_6457(): number {
        return this.get(field_9150.field_8563);
    }

    // 780 obf: g.fhv._dwl
    getSaturation(): number {
        return this.get(field_9150.legacyWhiteness);
    }

    // 780 obf: g.fhv._dwk
    getLightness(): number {
        return this.get(field_9150.legacyBrightness);
    }

    // 780 obf: g.fhv._rrl
    method_6458(): boolean {
        return this.get(field_9150.field_8564) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
