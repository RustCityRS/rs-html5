import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 783 obf: e.dys.c
const field_7868 = {
    // 783 obf: e.dys._dsh
    materialID: {
        type: BufferHeap.field_6832,
        field_6839: -1
    },
    // 783 obf: e.dys.size
    size: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dsi
    method_5537: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dsj
    method_5538: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dsl
    method_5539: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dsn
    method_5540: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dso
    isCubemap: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dsv
    speedU: {
        type: BufferHeap.field_6830,
        field_6839: 0
    },
    // 783 obf: e.dys._dsx
    speedV: {
        type: BufferHeap.field_6830,
        field_6839: 0
    },
    // 783 obf: e.dys._czb
    field_7243: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._czc
    field_7244: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dtr
    field_7253: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dtt
    field_7254: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dtk
    hdr: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dsz
    field_7245: {
        type: BufferHeap.field_6830,
        field_6839: 0
    },
    // 783 obf: e.dys._dtb
    field_7246: {
        type: BufferHeap.field_6830,
        field_6839: 0
    },
    // 783 obf: e.dys._rqd
    field_7263: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dtl
    facetMode: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._czt
    blendMode: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._cte
    alphaMode: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._czv
    field_7252: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dtn
    repeatS: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dtp
    repeatT: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqf
    field_7264: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqh
    field_7265: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqi
    field_7266: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqj
    field_7267: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rql
    field_7268: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqn
    field_7269: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqo
    field_7270: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqp
    field_7271: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_6833,
        field_6839: 0
    },
    // 783 obf: e.dys._rqr
    field_7272: {
        type: BufferHeap.field_6833,
        field_6839: 0
    }
};
// 783 obf: e.dys.a
let field_7869: number | undefined = undefined;

// 783 obf: e.dys
export class Material {
    // 783 obf: e.dys._ldc
    readonly field_7149: { field_6829: number; field_6845: number };

    // 783 obf: e.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_7869 === undefined) {
            field_7869 = (BufferHeap.method_5217 as ((arg0: typeof field_7868) => number) & typeof BufferHeap.method_5217)(field_7868);
        }
        if (arg0 !== undefined) {
            this.field_7149 = BufferHeap.method_5216(field_7869) as { field_6829: number; field_6845: number };
            (
                BufferHeap.method_5218 as ((arg0: typeof field_7868, arg1: { field_6829: number; field_6845: number }) => void) &
                    typeof BufferHeap.method_5218
            )(field_7868, this.field_7149);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7149 = BufferHeap.method_5216(arg1.byteLength) as { field_6829: number; field_6845: number };
            (
                BufferHeap.field_6837!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7149.field_6829);
        } else {
            throw new Error('2152 ');
        }
    }

    // 783 obf: e.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_6832 | typeof BufferHeap.field_6833 | typeof BufferHeap.field_6830;

            // 783 obf: e._dcy
            field_6834?: Int32Array | Uint32Array | Float32Array;
            // 783 obf: e._ddl
            field_6829?: number;
        },
        arg1: number
    ): void {
        arg0.field_6834![this.field_7149.field_6829 + arg0.field_6829!] = arg1;
    }

    // 783 obf: e.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_6832 | typeof BufferHeap.field_6833 | typeof BufferHeap.field_6830;

        // 783 obf: e._dcy
        field_6834?: Int32Array | Uint32Array | Float32Array;
        // 783 obf: e._ddl
        field_6829?: number;
    }): number {
        return arg0.field_6834![this.field_7149.field_6829 + arg0.field_6829!];
    }

    // 783 obf: e.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_7868.materialID, arg0.getID());
        this.set(field_7868.size, arg0.getSize());
        this.set(field_7868.method_5537, arg0.method_5514() ? 1 : 0);
        this.set(field_7868.method_5538, arg0.method_5515() ? 1 : 0);
        this.set(field_7868.method_5539, arg0.method_5516() ? 1 : 0);
        this.set(field_7868.method_5540, arg0.method_5517() ? 1 : 0);
        this.set(field_7868.isCubemap, arg0.method_5518() ? 1 : 0);
        this.set(field_7868.speedU, arg0.method_5520() / 64);
        this.set(field_7868.speedV, arg0.method_5521() / 64);
        this.set(field_7868.field_7243, arg0.method_5522() ? 1 : 0);
        this.set(field_7868.field_7244, arg0.method_5523() ? 1 : 0);
        this.set(field_7868.field_7253, arg0.method_5524() ? 1 : 0);
        this.set(field_7868.field_7254, arg0.method_5525() ? 1 : 0);
        this.set(field_7868.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_7868.field_7245, arg0.method_5526());
        this.set(field_7868.field_7246, arg0.method_5527());
        this.set(field_7868.field_7263, ((arg0.method_5528() & 0xffffff) << 8) | ((arg0.method_5528() >> 24) & 255));
        this.set(field_7868.field_7266, ((arg0.method_5450() & 0xffffff) << 8) | ((arg0.method_5450() >> 24) & 255));
        this.set(field_7868.field_7267, ((arg0.method_5451() & 0xffffff) << 8) | ((arg0.method_5451() >> 24) & 255));
        this.set(field_7868.field_7268, ((arg0.method_5449() & 0xffffff) << 8) | ((arg0.method_5449() >> 24) & 255));
        this.set(field_7868.field_7269, ((arg0.method_5529() & 0xffffff) << 8) | ((arg0.method_5529() >> 24) & 255));
        this.set(field_7868.facetMode, arg0.getFacetMode());
        this.set(field_7868.blendMode, arg0.getBlendMode());
        this.set(field_7868.alphaMode, arg0.getAlphaMode());
        this.set(field_7868.field_7252, arg0.method_5530());
        this.set(field_7868.repeatS, arg0.getRepeatS());
        this.set(field_7868.repeatT, arg0.getRepeatT());
        this.set(field_7868.field_7264, arg0.isHighDetail() ? 0 : 1);
        this.set(field_7868.field_7265, 0);
        this.set(field_7868.field_7270, arg0.method_5531() ? 1 : 0);
        this.set(field_7868.field_7271, (ColourUtils.method_5541(arg0.getAverageColour()) << 8) | 255);
        this.set(field_7868.legacyWhiteness, arg0.getSaturation());
        this.set(field_7868.legacyBrightness, arg0.getLightness());
        this.set(field_7868.field_7272, arg0.isLowDetail() ? 1 : 0);
    }

    // 783 obf: e.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_6834!.slice(this.field_7149.field_6829 * 4, this.field_7149.field_6829 * 4 + this.field_7149.field_6845)
        );
    }

    // 783 obf: e.dys._bjx
    getID(): number {
        return this.get(field_7868.materialID);
    }

    // 783 obf: e.dys.getSize
    getSize(): number {
        return this.get(field_7868.size);
    }

    // 783 obf: e.dys._dsi
    method_5537(): boolean {
        return this.get(field_7868.method_5537) === 1;
    }

    // 783 obf: e.dys._dsj
    method_5538(): boolean {
        return this.get(field_7868.method_5538) === 1;
    }

    // 783 obf: e.dys._dsl
    method_5539(): boolean {
        return this.get(field_7868.method_5539) === 1;
    }

    // 783 obf: e.dys._dsn
    method_5540(): boolean {
        return this.get(field_7868.method_5540) === 1;
    }

    // 783 obf: e.dys._dso
    isCubemap(): boolean {
        return this.get(field_7868.isCubemap) === 1;
    }

    // 783 obf: e.dys._duy
    method_5520(): number {
        return this.get(field_7868.speedU);
    }

    // 783 obf: e.dys._duz
    method_5521(): number {
        return this.get(field_7868.speedV);
    }

    // 783 obf: e.dys._rqs
    method_5546(): boolean {
        return this.get(field_7868.field_7243) === 1;
    }

    // 783 obf: e.dys._rqt
    method_5547(): boolean {
        return this.get(field_7868.field_7244) === 1;
    }

    // 783 obf: e.dys._rqu
    method_5548(): boolean {
        return this.get(field_7868.field_7253) === 1;
    }

    // 783 obf: e.dys._rqw
    method_5549(): boolean {
        return this.get(field_7868.field_7254) === 1;
    }

    // 783 obf: e.dys._rqy
    isHdr(): boolean {
        return this.get(field_7868.hdr) === 1;
    }

    // 783 obf: e.dys._dvi
    method_5526(): number {
        return this.get(field_7868.field_7245);
    }

    // 783 obf: e.dys._dvj
    method_5527(): number {
        return this.get(field_7868.field_7246);
    }

    // 783 obf: e.dys._rqz
    method_5550(): number {
        return this.get(field_7868.field_7263);
    }

    // 783 obf: e.dys._hyc
    method_5551(): number {
        return this.get(field_7868.field_7266);
    }

    // 783 obf: e.dys._rrb
    method_5552(): number {
        return this.get(field_7868.field_7267);
    }

    // 783 obf: e.dys._rrd
    method_5553(): number {
        return this.get(field_7868.field_7268);
    }

    // 783 obf: e.dys._rrf
    method_5554(): number {
        return this.get(field_7868.field_7269);
    }

    // 783 obf: e.dys._dvs
    getFacetMode(): number {
        return this.get(field_7868.facetMode);
    }

    // 783 obf: e.dys._cyl
    getBlendMode(): number {
        return this.get(field_7868.blendMode);
    }

    // 783 obf: e.dys._dvt
    getAlphaMode(): number {
        return this.get(field_7868.alphaMode);
    }

    // 783 obf: e.dys._dvu
    method_5530(): number {
        return this.get(field_7868.field_7252);
    }

    // 783 obf: e.dys._dvv
    getRepeatS(): number {
        return this.get(field_7868.repeatS);
    }

    // 783 obf: e.dys._dvw
    getRepeatT(): number {
        return this.get(field_7868.repeatT);
    }

    // 783 obf: e.dys._kte
    method_5513(): boolean {
        return this.get(field_7868.field_7264) === 1;
    }

    // 783 obf: e.dys._rrh
    method_5555(): boolean {
        return this.get(field_7868.field_7265) === 1;
    }

    // 783 obf: e.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_7868.field_7270) === 1;
    }

    // 783 obf: e.dys._rrj
    method_5556(): number {
        return this.get(field_7868.field_7271);
    }

    // 783 obf: e.dys._dwl
    getSaturation(): number {
        return this.get(field_7868.legacyWhiteness);
    }

    // 783 obf: e.dys._internal_dwk
    getLightness(): number {
        return this.get(field_7868.legacyBrightness);
    }

    // 783 obf: e.dys._rrl
    method_5557(): boolean {
        return this.get(field_7868.field_7272) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
