import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 822 obf: e.dys.c
const field_8204 = {
    // 822 obf: e.dys._dsh
    materialID: {
        type: BufferHeap.field_7170,
        field_7177: -1
    },
    // 822 obf: e.dys.size
    size: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dsi
    method_5772: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dsj
    method_5773: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dsl
    method_5774: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dsn
    method_5775: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dso
    isCubemap: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dsv
    speedU: {
        type: BufferHeap.field_7168,
        field_7177: 0
    },
    // 822 obf: e.dys._dsx
    speedV: {
        type: BufferHeap.field_7168,
        field_7177: 0
    },
    // 822 obf: e.dys._dbb
    field_7574: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dbd
    field_7575: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dtr
    field_7584: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dtt
    field_7585: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dtk
    hdr: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dsz
    field_7576: {
        type: BufferHeap.field_7168,
        field_7177: 0
    },
    // 822 obf: e.dys._dtb
    field_7577: {
        type: BufferHeap.field_7168,
        field_7177: 0
    },
    // 822 obf: e.dys._rqd
    field_7594: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dtl
    facetMode: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dbx
    blendMode: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._cuw
    alphaMode: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dbz
    field_7583: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dtn
    repeatS: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dtp
    repeatT: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqf
    field_7595: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqh
    field_7596: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqi
    field_7597: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqj
    field_7598: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rql
    field_7599: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqn
    field_7600: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqo
    field_7601: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqp
    field_7602: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_7171,
        field_7177: 0
    },
    // 822 obf: e.dys._rqr
    field_7603: {
        type: BufferHeap.field_7171,
        field_7177: 0
    }
};
// 822 obf: e.dys.a
let field_8205: number | undefined = undefined;

// 822 obf: e.dys
export class Material {
    // 822 obf: e.dys._ldc
    readonly field_7483: { field_7167: number; field_7183: number };

    // 822 obf: e.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_8205 === undefined) {
            field_8205 = (BufferHeap.method_5452 as ((arg0: typeof field_8204) => number) & typeof BufferHeap.method_5452)(field_8204);
        }
        if (arg0 !== undefined) {
            this.field_7483 = BufferHeap.method_5451(field_8205) as { field_7167: number; field_7183: number };
            (
                BufferHeap.method_5453 as ((arg0: typeof field_8204, arg1: { field_7167: number; field_7183: number }) => void) &
                    typeof BufferHeap.method_5453
            )(field_8204, this.field_7483);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7483 = BufferHeap.method_5451(arg1.byteLength) as { field_7167: number; field_7183: number };
            (
                BufferHeap.field_7175!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7483.field_7167);
        } else {
            throw new Error('2152 ');
        }
    }

    // 822 obf: e.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_7170 | typeof BufferHeap.field_7171 | typeof BufferHeap.field_7168;

            // 822 obf: e._dcy
            field_7172?: Int32Array | Uint32Array | Float32Array;
            // 822 obf: e._ddl
            field_7167?: number;
        },
        arg1: number
    ): void {
        arg0.field_7172![this.field_7483.field_7167 + arg0.field_7167!] = arg1;
    }

    // 822 obf: e.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_7170 | typeof BufferHeap.field_7171 | typeof BufferHeap.field_7168;

        // 822 obf: e._dcy
        field_7172?: Int32Array | Uint32Array | Float32Array;
        // 822 obf: e._ddl
        field_7167?: number;
    }): number {
        return arg0.field_7172![this.field_7483.field_7167 + arg0.field_7167!];
    }

    // 822 obf: e.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_8204.materialID, arg0.getID());
        this.set(field_8204.size, arg0.getSize());
        this.set(field_8204.method_5772, arg0.method_5749() ? 1 : 0);
        this.set(field_8204.method_5773, arg0.method_5750() ? 1 : 0);
        this.set(field_8204.method_5774, arg0.method_5751() ? 1 : 0);
        this.set(field_8204.method_5775, arg0.method_5752() ? 1 : 0);
        this.set(field_8204.isCubemap, arg0.method_5753() ? 1 : 0);
        this.set(field_8204.speedU, arg0.method_5755() / 64);
        this.set(field_8204.speedV, arg0.method_5756() / 64);
        this.set(field_8204.field_7574, arg0.method_5757() ? 1 : 0);
        this.set(field_8204.field_7575, arg0.method_5758() ? 1 : 0);
        this.set(field_8204.field_7584, arg0.method_5759() ? 1 : 0);
        this.set(field_8204.field_7585, arg0.method_5760() ? 1 : 0);
        this.set(field_8204.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_8204.field_7576, arg0.method_5761());
        this.set(field_8204.field_7577, arg0.method_5762());
        this.set(field_8204.field_7594, ((arg0.method_5763() & 0xffffff) << 8) | ((arg0.method_5763() >> 24) & 255));
        this.set(field_8204.field_7597, ((arg0.method_5685() & 0xffffff) << 8) | ((arg0.method_5685() >> 24) & 255));
        this.set(field_8204.field_7598, ((arg0.method_5686() & 0xffffff) << 8) | ((arg0.method_5686() >> 24) & 255));
        this.set(field_8204.field_7599, ((arg0.method_5684() & 0xffffff) << 8) | ((arg0.method_5684() >> 24) & 255));
        this.set(field_8204.field_7600, ((arg0.method_5764() & 0xffffff) << 8) | ((arg0.method_5764() >> 24) & 255));
        this.set(field_8204.facetMode, arg0.getFacetMode());
        this.set(field_8204.blendMode, arg0.getBlendMode());
        this.set(field_8204.alphaMode, arg0.getAlphaMode());
        this.set(field_8204.field_7583, arg0.method_5765());
        this.set(field_8204.repeatS, arg0.getRepeatS());
        this.set(field_8204.repeatT, arg0.getRepeatT());
        this.set(field_8204.field_7595, arg0.isHighDetail() ? 0 : 1);
        this.set(field_8204.field_7596, 0);
        this.set(field_8204.field_7601, arg0.method_5766() ? 1 : 0);
        this.set(field_8204.field_7602, (ColourUtils.method_5776(arg0.getAverageColour()) << 8) | 255);
        this.set(field_8204.legacyWhiteness, arg0.getSaturation());
        this.set(field_8204.legacyBrightness, arg0.getLightness());
        this.set(field_8204.field_7603, arg0.isLowDetail() ? 1 : 0);
    }

    // 822 obf: e.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_7172!.slice(this.field_7483.field_7167 * 4, this.field_7483.field_7167 * 4 + this.field_7483.field_7183)
        );
    }

    // 822 obf: e.dys._bjx
    getID(): number {
        return this.get(field_8204.materialID);
    }

    // 822 obf: e.dys.getSize
    getSize(): number {
        return this.get(field_8204.size);
    }

    // 822 obf: e.dys._dsi
    method_5772(): boolean {
        return this.get(field_8204.method_5772) === 1;
    }

    // 822 obf: e.dys._dsj
    method_5773(): boolean {
        return this.get(field_8204.method_5773) === 1;
    }

    // 822 obf: e.dys._dsl
    method_5774(): boolean {
        return this.get(field_8204.method_5774) === 1;
    }

    // 822 obf: e.dys._dsn
    method_5775(): boolean {
        return this.get(field_8204.method_5775) === 1;
    }

    // 822 obf: e.dys._dso
    isCubemap(): boolean {
        return this.get(field_8204.isCubemap) === 1;
    }

    // 822 obf: e.dys._duy
    method_5755(): number {
        return this.get(field_8204.speedU);
    }

    // 822 obf: e.dys._duz
    method_5756(): number {
        return this.get(field_8204.speedV);
    }

    // 822 obf: e.dys._rqs
    method_5781(): boolean {
        return this.get(field_8204.field_7574) === 1;
    }

    // 822 obf: e.dys._rqt
    method_5782(): boolean {
        return this.get(field_8204.field_7575) === 1;
    }

    // 822 obf: e.dys._rqu
    method_5783(): boolean {
        return this.get(field_8204.field_7584) === 1;
    }

    // 822 obf: e.dys._rqw
    method_5784(): boolean {
        return this.get(field_8204.field_7585) === 1;
    }

    // 822 obf: e.dys._rqy
    isHdr(): boolean {
        return this.get(field_8204.hdr) === 1;
    }

    // 822 obf: e.dys._dvi
    method_5761(): number {
        return this.get(field_8204.field_7576);
    }

    // 822 obf: e.dys._dvj
    method_5762(): number {
        return this.get(field_8204.field_7577);
    }

    // 822 obf: e.dys._rqz
    method_5785(): number {
        return this.get(field_8204.field_7594);
    }

    // 822 obf: e.dys._hyc
    method_5786(): number {
        return this.get(field_8204.field_7597);
    }

    // 822 obf: e.dys._rrb
    method_5787(): number {
        return this.get(field_8204.field_7598);
    }

    // 822 obf: e.dys._rrd
    method_5788(): number {
        return this.get(field_8204.field_7599);
    }

    // 822 obf: e.dys._rrf
    method_5789(): number {
        return this.get(field_8204.field_7600);
    }

    // 822 obf: e.dys._dvs
    getFacetMode(): number {
        return this.get(field_8204.facetMode);
    }

    // 822 obf: e.dys._cyl
    getBlendMode(): number {
        return this.get(field_8204.blendMode);
    }

    // 822 obf: e.dys._dvt
    getAlphaMode(): number {
        return this.get(field_8204.alphaMode);
    }

    // 822 obf: e.dys._dvu
    method_5765(): number {
        return this.get(field_8204.field_7583);
    }

    // 822 obf: e.dys._dvv
    getRepeatS(): number {
        return this.get(field_8204.repeatS);
    }

    // 822 obf: e.dys._dvw
    getRepeatT(): number {
        return this.get(field_8204.repeatT);
    }

    // 822 obf: e.dys._lbu
    method_5748(): boolean {
        return this.get(field_8204.field_7595) === 1;
    }

    // 822 obf: e.dys._rrh
    method_5790(): boolean {
        return this.get(field_8204.field_7596) === 1;
    }

    // 822 obf: e.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_8204.field_7601) === 1;
    }

    // 822 obf: e.dys._rrj
    method_5791(): number {
        return this.get(field_8204.field_7602);
    }

    // 822 obf: e.dys._dwl
    getSaturation(): number {
        return this.get(field_8204.legacyWhiteness);
    }

    // 822 obf: e.dys._dwk
    getLightness(): number {
        return this.get(field_8204.legacyBrightness);
    }

    // 822 obf: e.dys._rrl
    method_5792(): boolean {
        return this.get(field_8204.field_7603) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
