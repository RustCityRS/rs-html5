import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 780 obf: e.dys.c
const field_7840 = {
    // 780 obf: e.dys._dsh
    materialID: {
        type: BufferHeap.field_6805,
        field_6812: -1
    },
    // 780 obf: e.dys.size
    size: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dsi
    method_5509: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dsj
    method_5510: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dsl
    method_5511: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dsn
    method_5512: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dso
    isCubemap: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dsv
    speedU: {
        type: BufferHeap.field_6803,
        field_6812: 0
    },
    // 780 obf: e.dys._dsx
    speedV: {
        type: BufferHeap.field_6803,
        field_6812: 0
    },
    // 780 obf: e.dys._czf
    field_7213: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._czg
    field_7214: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dtr
    field_7223: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dtt
    field_7224: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dtk
    hdr: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dsz
    field_7215: {
        type: BufferHeap.field_6803,
        field_6812: 0
    },
    // 780 obf: e.dys._dtb
    field_7216: {
        type: BufferHeap.field_6803,
        field_6812: 0
    },
    // 780 obf: e.dys._rqd
    field_7233: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dtl
    facetMode: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._czy
    blendMode: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._ctl
    alphaMode: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._czz
    field_7222: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dtn
    repeatS: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dtp
    repeatT: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqf
    field_7234: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqh
    field_7235: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqi
    field_7236: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqj
    field_7237: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rql
    field_7238: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqn
    field_7239: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqo
    field_7240: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqp
    field_7241: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_6806,
        field_6812: 0
    },
    // 780 obf: e.dys._rqr
    field_7242: {
        type: BufferHeap.field_6806,
        field_6812: 0
    }
};
// 780 obf: e.dys.a
let field_7841: number | undefined = undefined;

// 780 obf: e.dys
export class Material {
    // 780 obf: e.dys._ldc
    readonly field_7120: { field_6802: number; field_6818: number };

    // 780 obf: e.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_7841 === undefined) {
            field_7841 = (BufferHeap.method_5187 as ((arg0: typeof field_7840) => number) & typeof BufferHeap.method_5187)(field_7840);
        }
        if (arg0 !== undefined) {
            this.field_7120 = BufferHeap.method_5186(field_7841) as { field_6802: number; field_6818: number };
            (
                BufferHeap.method_5188 as ((arg0: typeof field_7840, arg1: { field_6802: number; field_6818: number }) => void) &
                    typeof BufferHeap.method_5188
            )(field_7840, this.field_7120);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7120 = BufferHeap.method_5186(arg1.byteLength) as { field_6802: number; field_6818: number };
            (
                BufferHeap.field_6810!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7120.field_6802);
        } else {
            throw new Error('2152 ');
        }
    }

    // 780 obf: e.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_6805 | typeof BufferHeap.field_6806 | typeof BufferHeap.field_6803;

            // 780 obf: e._dcy
            field_6807?: Int32Array | Uint32Array | Float32Array;
            // 780 obf: e._ddl
            field_6802?: number;
        },
        arg1: number
    ): void {
        arg0.field_6807![this.field_7120.field_6802 + arg0.field_6802!] = arg1;
    }

    // 780 obf: e.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_6805 | typeof BufferHeap.field_6806 | typeof BufferHeap.field_6803;

        // 780 obf: e._dcy
        field_6807?: Int32Array | Uint32Array | Float32Array;
        // 780 obf: e._ddl
        field_6802?: number;
    }): number {
        return arg0.field_6807![this.field_7120.field_6802 + arg0.field_6802!];
    }

    // 780 obf: e.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_7840.materialID, arg0.getID());
        this.set(field_7840.size, arg0.getSize());
        this.set(field_7840.method_5509, arg0.method_5486() ? 1 : 0);
        this.set(field_7840.method_5510, arg0.method_5487() ? 1 : 0);
        this.set(field_7840.method_5511, arg0.method_5488() ? 1 : 0);
        this.set(field_7840.method_5512, arg0.method_5489() ? 1 : 0);
        this.set(field_7840.isCubemap, arg0.method_5490() ? 1 : 0);
        this.set(field_7840.speedU, arg0.method_5492() / 64);
        this.set(field_7840.speedV, arg0.method_5493() / 64);
        this.set(field_7840.field_7213, arg0.method_5494() ? 1 : 0);
        this.set(field_7840.field_7214, arg0.method_5495() ? 1 : 0);
        this.set(field_7840.field_7223, arg0.method_5496() ? 1 : 0);
        this.set(field_7840.field_7224, arg0.method_5497() ? 1 : 0);
        this.set(field_7840.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_7840.field_7215, arg0.method_5498());
        this.set(field_7840.field_7216, arg0.method_5499());
        this.set(field_7840.field_7233, ((arg0.method_5500() & 0xffffff) << 8) | ((arg0.method_5500() >> 24) & 255));
        this.set(field_7840.field_7236, ((arg0.method_5421() & 0xffffff) << 8) | ((arg0.method_5421() >> 24) & 255));
        this.set(field_7840.field_7237, ((arg0.method_5422() & 0xffffff) << 8) | ((arg0.method_5422() >> 24) & 255));
        this.set(field_7840.field_7238, ((arg0.method_5420() & 0xffffff) << 8) | ((arg0.method_5420() >> 24) & 255));
        this.set(field_7840.field_7239, ((arg0.method_5501() & 0xffffff) << 8) | ((arg0.method_5501() >> 24) & 255));
        this.set(field_7840.facetMode, arg0.getFacetMode());
        this.set(field_7840.blendMode, arg0.getBlendMode());
        this.set(field_7840.alphaMode, arg0.getAlphaMode());
        this.set(field_7840.field_7222, arg0.method_5502());
        this.set(field_7840.repeatS, arg0.getRepeatS());
        this.set(field_7840.repeatT, arg0.getRepeatT());
        this.set(field_7840.field_7234, arg0.isHighDetail() ? 0 : 1);
        this.set(field_7840.field_7235, 0);
        this.set(field_7840.field_7240, arg0.method_5503() ? 1 : 0);
        this.set(field_7840.field_7241, (ColourUtils.method_5513(arg0.getAverageColour()) << 8) | 255);
        this.set(field_7840.legacyWhiteness, arg0.getSaturation());
        this.set(field_7840.legacyBrightness, arg0.getLightness());
        this.set(field_7840.field_7242, arg0.isLowDetail() ? 1 : 0);
    }

    // 780 obf: e.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_6807!.slice(this.field_7120.field_6802 * 4, this.field_7120.field_6802 * 4 + this.field_7120.field_6818)
        );
    }

    // 780 obf: e.dys._bjx
    getID(): number {
        return this.get(field_7840.materialID);
    }

    // 780 obf: e.dys.getSize
    getSize(): number {
        return this.get(field_7840.size);
    }

    // 780 obf: e.dys._dsi
    method_5509(): boolean {
        return this.get(field_7840.method_5509) === 1;
    }

    // 780 obf: e.dys._dsj
    method_5510(): boolean {
        return this.get(field_7840.method_5510) === 1;
    }

    // 780 obf: e.dys._dsl
    method_5511(): boolean {
        return this.get(field_7840.method_5511) === 1;
    }

    // 780 obf: e.dys._dsn
    method_5512(): boolean {
        return this.get(field_7840.method_5512) === 1;
    }

    // 780 obf: e.dys._dso
    isCubemap(): boolean {
        return this.get(field_7840.isCubemap) === 1;
    }

    // 780 obf: e.dys._duy
    method_5492(): number {
        return this.get(field_7840.speedU);
    }

    // 780 obf: e.dys._duz
    method_5493(): number {
        return this.get(field_7840.speedV);
    }

    // 780 obf: e.dys._rqs
    method_5518(): boolean {
        return this.get(field_7840.field_7213) === 1;
    }

    // 780 obf: e.dys._rqt
    method_5519(): boolean {
        return this.get(field_7840.field_7214) === 1;
    }

    // 780 obf: e.dys._rqu
    method_5520(): boolean {
        return this.get(field_7840.field_7223) === 1;
    }

    // 780 obf: e.dys._rqw
    method_5521(): boolean {
        return this.get(field_7840.field_7224) === 1;
    }

    // 780 obf: e.dys._rqy
    isHdr(): boolean {
        return this.get(field_7840.hdr) === 1;
    }

    // 780 obf: e.dys._dvi
    method_5498(): number {
        return this.get(field_7840.field_7215);
    }

    // 780 obf: e.dys._dvj
    method_5499(): number {
        return this.get(field_7840.field_7216);
    }

    // 780 obf: e.dys._rqz
    method_5522(): number {
        return this.get(field_7840.field_7233);
    }

    // 780 obf: e.dys._hyc
    method_5523(): number {
        return this.get(field_7840.field_7236);
    }

    // 780 obf: e.dys._rrb
    method_5524(): number {
        return this.get(field_7840.field_7237);
    }

    // 780 obf: e.dys._rrd
    method_5525(): number {
        return this.get(field_7840.field_7238);
    }

    // 780 obf: e.dys._rrf
    method_5526(): number {
        return this.get(field_7840.field_7239);
    }

    // 780 obf: e.dys._dvs
    getFacetMode(): number {
        return this.get(field_7840.facetMode);
    }

    // 780 obf: e.dys._cyl
    getBlendMode(): number {
        return this.get(field_7840.blendMode);
    }

    // 780 obf: e.dys._dvt
    getAlphaMode(): number {
        return this.get(field_7840.alphaMode);
    }

    // 780 obf: e.dys._dvu
    method_5502(): number {
        return this.get(field_7840.field_7222);
    }

    // 780 obf: e.dys._dvv
    getRepeatS(): number {
        return this.get(field_7840.repeatS);
    }

    // 780 obf: e.dys._dvw
    getRepeatT(): number {
        return this.get(field_7840.repeatT);
    }

    // 780 obf: e.dys._kto
    method_5485(): boolean {
        return this.get(field_7840.field_7234) === 1;
    }

    // 780 obf: e.dys._rrh
    method_5527(): boolean {
        return this.get(field_7840.field_7235) === 1;
    }

    // 780 obf: e.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_7840.field_7240) === 1;
    }

    // 780 obf: e.dys._rrj
    method_5528(): number {
        return this.get(field_7840.field_7241);
    }

    // 780 obf: e.dys._dwl
    getSaturation(): number {
        return this.get(field_7840.legacyWhiteness);
    }

    // 780 obf: e.dys._dwk
    getLightness(): number {
        return this.get(field_7840.legacyBrightness);
    }

    // 780 obf: e.dys._rrl
    method_5529(): boolean {
        return this.get(field_7840.field_7242) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
