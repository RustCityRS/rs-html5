import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 789 obf: e.dys.c
const field_7977 = {
    // 789 obf: e.dys._dsh
    materialID: {
        type: BufferHeap.field_6947,
        field_6954: -1
    },
    // 789 obf: e.dys.size
    size: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dsi
    method_5621: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dsj
    method_5622: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dsl
    method_5623: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dsn
    method_5624: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dso
    isCubemap: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._internal_dsv
    speedU: {
        type: BufferHeap.field_6945,
        field_6954: 0
    },
    // 789 obf: e.dys._dsx
    speedV: {
        type: BufferHeap.field_6945,
        field_6954: 0
    },
    // 789 obf: e.dys._dak
    field_7353: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dal
    field_7354: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dtr
    field_7363: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dtt
    field_7364: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dtk
    hdr: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dsz
    field_7355: {
        type: BufferHeap.field_6945,
        field_6954: 0
    },
    // 789 obf: e.dys._dtb
    field_7356: {
        type: BufferHeap.field_6945,
        field_6954: 0
    },
    // 789 obf: e.dys._rqd
    field_7373: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dtl
    facetMode: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dbf
    blendMode: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._cua
    alphaMode: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dbg
    field_7362: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dtn
    repeatS: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dtp
    repeatT: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqf
    field_7374: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqh
    field_7375: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqi
    field_7376: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqj
    field_7377: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rql
    field_7378: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqn
    field_7379: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqo
    field_7380: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqp
    field_7381: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_6948,
        field_6954: 0
    },
    // 789 obf: e.dys._rqr
    field_7382: {
        type: BufferHeap.field_6948,
        field_6954: 0
    }
};
// 789 obf: e.dys.a
let field_7978: number | undefined = undefined;

// 789 obf: e.dys
export class Material {
    // 789 obf: e.dys._ldc
    readonly field_7264: { field_6944: number; field_6960: number };

    // 789 obf: e.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_7978 === undefined) {
            field_7978 = (BufferHeap.method_5300 as ((arg0: typeof field_7977) => number) & typeof BufferHeap.method_5300)(field_7977);
        }
        if (arg0 !== undefined) {
            this.field_7264 = BufferHeap.method_5299(field_7978) as { field_6944: number; field_6960: number };
            (
                BufferHeap.method_5301 as ((arg0: typeof field_7977, arg1: { field_6944: number; field_6960: number }) => void) &
                    typeof BufferHeap.method_5301
            )(field_7977, this.field_7264);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7264 = BufferHeap.method_5299(arg1.byteLength) as { field_6944: number; field_6960: number };
            (
                BufferHeap.field_6952!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7264.field_6944);
        } else {
            throw new Error('2152 ');
        }
    }

    // 789 obf: e.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_6947 | typeof BufferHeap.field_6948 | typeof BufferHeap.field_6945;

            // 789 obf: e._dcy
            field_6949?: Int32Array | Uint32Array | Float32Array;
            // 789 obf: e._ddl
            field_6944?: number;
        },
        arg1: number
    ): void {
        arg0.field_6949![this.field_7264.field_6944 + arg0.field_6944!] = arg1;
    }

    // 789 obf: e.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_6947 | typeof BufferHeap.field_6948 | typeof BufferHeap.field_6945;

        // 789 obf: e._dcy
        field_6949?: Int32Array | Uint32Array | Float32Array;
        // 789 obf: e._ddl
        field_6944?: number;
    }): number {
        return arg0.field_6949![this.field_7264.field_6944 + arg0.field_6944!];
    }

    // 789 obf: e.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_7977.materialID, arg0.getID());
        this.set(field_7977.size, arg0.getSize());
        this.set(field_7977.method_5621, arg0._internal_dum() ? 1 : 0);
        this.set(field_7977.method_5622, arg0.method_5599() ? 1 : 0);
        this.set(field_7977.method_5623, arg0.method_5600() ? 1 : 0);
        this.set(field_7977.method_5624, arg0.method_5601() ? 1 : 0);
        this.set(field_7977.isCubemap, arg0.method_5602() ? 1 : 0);
        this.set(field_7977.speedU, arg0.method_5604() / 64);
        this.set(field_7977.speedV, arg0.method_5605() / 64);
        this.set(field_7977.field_7353, arg0.method_5606() ? 1 : 0);
        this.set(field_7977.field_7354, arg0.method_5607() ? 1 : 0);
        this.set(field_7977.field_7363, arg0.method_5608() ? 1 : 0);
        this.set(field_7977.field_7364, arg0.method_5609() ? 1 : 0);
        this.set(field_7977.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_7977.field_7355, arg0.method_5610());
        this.set(field_7977.field_7356, arg0.method_5611());
        this.set(field_7977.field_7373, ((arg0.method_5612() & 0xffffff) << 8) | ((arg0.method_5612() >> 24) & 255));
        this.set(field_7977.field_7376, ((arg0.method_5534() & 0xffffff) << 8) | ((arg0.method_5534() >> 24) & 255));
        this.set(field_7977.field_7377, ((arg0.method_5535() & 0xffffff) << 8) | ((arg0.method_5535() >> 24) & 255));
        this.set(field_7977.field_7378, ((arg0.method_5533() & 0xffffff) << 8) | ((arg0.method_5533() >> 24) & 255));
        this.set(field_7977.field_7379, ((arg0.method_5613() & 0xffffff) << 8) | ((arg0.method_5613() >> 24) & 255));
        this.set(field_7977.facetMode, arg0.getFacetMode());
        this.set(field_7977.blendMode, arg0.getBlendMode());
        this.set(field_7977.alphaMode, arg0.getAlphaMode());
        this.set(field_7977.field_7362, arg0.method_5614());
        this.set(field_7977.repeatS, arg0.getRepeatS());
        this.set(field_7977.repeatT, arg0.getRepeatT());
        this.set(field_7977.field_7374, arg0.isHighDetail() ? 0 : 1);
        this.set(field_7977.field_7375, 0);
        this.set(field_7977.field_7380, arg0.method_5615() ? 1 : 0);
        this.set(field_7977.field_7381, (ColourUtils.method_5625(arg0.getAverageColour()) << 8) | 255);
        this.set(field_7977.legacyWhiteness, arg0.getSaturation());
        this.set(field_7977.legacyBrightness, arg0.getLightness());
        this.set(field_7977.field_7382, arg0.isLowDetail() ? 1 : 0);
    }

    // 789 obf: e.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_6949!.slice(this.field_7264.field_6944 * 4, this.field_7264.field_6944 * 4 + this.field_7264.field_6960)
        );
    }

    // 789 obf: e.dys._bjx
    getID(): number {
        return this.get(field_7977.materialID);
    }

    // 789 obf: e.dys.getSize
    getSize(): number {
        return this.get(field_7977.size);
    }

    // 789 obf: e.dys._dsi
    method_5621(): boolean {
        return this.get(field_7977.method_5621) === 1;
    }

    // 789 obf: e.dys._dsj
    method_5622(): boolean {
        return this.get(field_7977.method_5622) === 1;
    }

    // 789 obf: e.dys._dsl
    method_5623(): boolean {
        return this.get(field_7977.method_5623) === 1;
    }

    // 789 obf: e.dys._dsn
    method_5624(): boolean {
        return this.get(field_7977.method_5624) === 1;
    }

    // 789 obf: e.dys._dso
    isCubemap(): boolean {
        return this.get(field_7977.isCubemap) === 1;
    }

    // 789 obf: e.dys._duy
    method_5604(): number {
        return this.get(field_7977.speedU);
    }

    // 789 obf: e.dys._duz
    method_5605(): number {
        return this.get(field_7977.speedV);
    }

    // 789 obf: e.dys._rqs
    method_5630(): boolean {
        return this.get(field_7977.field_7353) === 1;
    }

    // 789 obf: e.dys._rqt
    method_5631(): boolean {
        return this.get(field_7977.field_7354) === 1;
    }

    // 789 obf: e.dys._rqu
    method_5632(): boolean {
        return this.get(field_7977.field_7363) === 1;
    }

    // 789 obf: e.dys._rqw
    method_5633(): boolean {
        return this.get(field_7977.field_7364) === 1;
    }

    // 789 obf: e.dys._rqy
    isHdr(): boolean {
        return this.get(field_7977.hdr) === 1;
    }

    // 789 obf: e.dys._dvi
    method_5610(): number {
        return this.get(field_7977.field_7355);
    }

    // 789 obf: e.dys._dvj
    method_5611(): number {
        return this.get(field_7977.field_7356);
    }

    // 789 obf: e.dys._rqz
    method_5634(): number {
        return this.get(field_7977.field_7373);
    }

    // 789 obf: e.dys._hyc
    method_5635(): number {
        return this.get(field_7977.field_7376);
    }

    // 789 obf: e.dys._rrb
    method_5636(): number {
        return this.get(field_7977.field_7377);
    }

    // 789 obf: e.dys._rrd
    method_5637(): number {
        return this.get(field_7977.field_7378);
    }

    // 789 obf: e.dys._rrf
    method_5638(): number {
        return this.get(field_7977.field_7379);
    }

    // 789 obf: e.dys._dvs
    getFacetMode(): number {
        return this.get(field_7977.facetMode);
    }

    // 789 obf: e.dys._cyl
    getBlendMode(): number {
        return this.get(field_7977.blendMode);
    }

    // 789 obf: e.dys._dvt
    getAlphaMode(): number {
        return this.get(field_7977.alphaMode);
    }

    // 789 obf: e.dys._dvu
    method_5614(): number {
        return this.get(field_7977.field_7362);
    }

    // 789 obf: e.dys._dvv
    getRepeatS(): number {
        return this.get(field_7977.repeatS);
    }

    // 789 obf: e.dys._dvw
    getRepeatT(): number {
        return this.get(field_7977.repeatT);
    }

    // 789 obf: e.dys._kxl
    method_5598(): boolean {
        return this.get(field_7977.field_7374) === 1;
    }

    // 789 obf: e.dys._rrh
    method_5639(): boolean {
        return this.get(field_7977.field_7375) === 1;
    }

    // 789 obf: e.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_7977.field_7380) === 1;
    }

    // 789 obf: e.dys._rrj
    method_5640(): number {
        return this.get(field_7977.field_7381);
    }

    // 789 obf: e.dys._dwl
    getSaturation(): number {
        return this.get(field_7977.legacyWhiteness);
    }

    // 789 obf: e.dys._dwk
    getLightness(): number {
        return this.get(field_7977.legacyBrightness);
    }

    // 789 obf: e.dys._rrl
    method_5641(): boolean {
        return this.get(field_7977.field_7382) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
