import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 855 obf: f.dys.c
const field_8176 = {
    // 855 obf: f.dys._dsh
    materialID: {
        type: BufferHeap.field_7141,
        field_7148: -1
    },
    // 855 obf: f.dys.size
    size: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dsi
    method_5769: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dsj
    method_5770: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dsl
    method_5771: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dsn
    method_5772: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dso
    isCubemap: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dsv
    speedU: {
        type: BufferHeap.field_7139,
        field_7148: 0
    },
    // 855 obf: f.dys._dsx
    speedV: {
        type: BufferHeap.field_7139,
        field_7148: 0
    },
    // 855 obf: f.dys._dab
    field_7548: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dac
    field_7549: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dtr
    field_7557: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dtt
    field_7558: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dtk
    hdr: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dsz
    field_7550: {
        type: BufferHeap.field_7139,
        field_7148: 0
    },
    // 855 obf: f.dys._internal_dtb
    _internal_dtb: {
        type: BufferHeap.field_7139,
        field_7148: 0
    },
    // 855 obf: f.dys._rqd
    field_7567: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dtl
    facetMode: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dbc
    blendMode: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._cut
    alphaMode: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dbe
    field_7556: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dtn
    repeatS: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dtp
    repeatT: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqf
    field_7568: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqh
    field_7569: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqi
    field_7570: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqj
    field_7571: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rql
    field_7572: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqn
    field_7573: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqo
    field_7574: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqp
    field_7575: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_7142,
        field_7148: 0
    },
    // 855 obf: f.dys._rqr
    field_7576: {
        type: BufferHeap.field_7142,
        field_7148: 0
    }
};
// 855 obf: f.dys.a
let field_8177: number | undefined = undefined;

// 855 obf: f.dys
export class Material {
    // 855 obf: f.dys._ldc
    readonly field_7454: { field_7138: number; field_7154: number };

    // 855 obf: f.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_8177 === undefined) {
            field_8177 = (BufferHeap.method_5448 as ((arg0: typeof field_8176) => number) & typeof BufferHeap.method_5448)(field_8176);
        }
        if (arg0 !== undefined) {
            this.field_7454 = BufferHeap.method_5447(field_8177) as { field_7138: number; field_7154: number };
            (
                BufferHeap.method_5449 as ((arg0: typeof field_8176, arg1: { field_7138: number; field_7154: number }) => void) &
                    typeof BufferHeap.method_5449
            )(field_8176, this.field_7454);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7454 = BufferHeap.method_5447(arg1.byteLength) as { field_7138: number; field_7154: number };
            (
                BufferHeap.field_7146!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7454.field_7138);
        } else {
            throw new Error('2152 ');
        }
    }

    // 855 obf: f.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_7141 | typeof BufferHeap.field_7142 | typeof BufferHeap.field_7139;

            // 855 obf: f._dcy
            field_7143?: Int32Array | Uint32Array | Float32Array;
            // 855 obf: f._ddl
            field_7138?: number;
        },
        arg1: number
    ): void {
        arg0.field_7143![this.field_7454.field_7138 + arg0.field_7138!] = arg1;
    }

    // 855 obf: f.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_7141 | typeof BufferHeap.field_7142 | typeof BufferHeap.field_7139;

        // 855 obf: f._dcy
        field_7143?: Int32Array | Uint32Array | Float32Array;
        // 855 obf: f._ddl
        field_7138?: number;
    }): number {
        return arg0.field_7143![this.field_7454.field_7138 + arg0.field_7138!];
    }

    // 855 obf: f.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_8176.materialID, arg0.getID());
        this.set(field_8176.size, arg0.getSize());
        this.set(field_8176.method_5769, arg0.method_5746() ? 1 : 0);
        this.set(field_8176.method_5770, arg0.method_5747() ? 1 : 0);
        this.set(field_8176.method_5771, arg0.method_5748() ? 1 : 0);
        this.set(field_8176.method_5772, arg0.method_5749() ? 1 : 0);
        this.set(field_8176.isCubemap, arg0.method_5750() ? 1 : 0);
        this.set(field_8176.speedU, arg0.method_5752() / 64);
        this.set(field_8176.speedV, arg0.method_5753() / 64);
        this.set(field_8176.field_7548, arg0.method_5754() ? 1 : 0);
        this.set(field_8176.field_7549, arg0.method_5755() ? 1 : 0);
        this.set(field_8176.field_7557, arg0.method_5756() ? 1 : 0);
        this.set(field_8176.field_7558, arg0.method_5757() ? 1 : 0);
        this.set(field_8176.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_8176.field_7550, arg0.method_5758());
        this.set(field_8176._internal_dtb, arg0.method_5759());
        this.set(field_8176.field_7567, ((arg0.method_5760() & 0xffffff) << 8) | ((arg0.method_5760() >> 24) & 255));
        this.set(field_8176.field_7570, ((arg0.method_5680() & 0xffffff) << 8) | ((arg0.method_5680() >> 24) & 255));
        this.set(field_8176.field_7571, ((arg0.method_5681() & 0xffffff) << 8) | ((arg0.method_5681() >> 24) & 255));
        this.set(field_8176.field_7572, ((arg0.method_5679() & 0xffffff) << 8) | ((arg0.method_5679() >> 24) & 255));
        this.set(field_8176.field_7573, ((arg0.method_5761() & 0xffffff) << 8) | ((arg0.method_5761() >> 24) & 255));
        this.set(field_8176.facetMode, arg0.getFacetMode());
        this.set(field_8176.blendMode, arg0.getBlendMode());
        this.set(field_8176.alphaMode, arg0.getAlphaMode());
        this.set(field_8176.field_7556, arg0.method_5762());
        this.set(field_8176.repeatS, arg0.getRepeatS());
        this.set(field_8176.repeatT, arg0.getRepeatT());
        this.set(field_8176.field_7568, arg0.isHighDetail() ? 0 : 1);
        this.set(field_8176.field_7569, 0);
        this.set(field_8176.field_7574, arg0.method_5763() ? 1 : 0);
        this.set(field_8176.field_7575, (ColourUtils.method_5773(arg0.getAverageColour()) << 8) | 255);
        this.set(field_8176.legacyWhiteness, arg0.getSaturation());
        this.set(field_8176.legacyBrightness, arg0.getLightness());
        this.set(field_8176.field_7576, arg0.isLowDetail() ? 1 : 0);
    }

    // 855 obf: f.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_7143!.slice(this.field_7454.field_7138 * 4, this.field_7454.field_7138 * 4 + this.field_7454.field_7154)
        );
    }

    // 855 obf: f.dys._bjx
    getID(): number {
        return this.get(field_8176.materialID);
    }

    // 855 obf: f.dys.getSize
    getSize(): number {
        return this.get(field_8176.size);
    }

    // 855 obf: f.dys._dsi
    method_5769(): boolean {
        return this.get(field_8176.method_5769) === 1;
    }

    // 855 obf: f.dys._dsj
    method_5770(): boolean {
        return this.get(field_8176.method_5770) === 1;
    }

    // 855 obf: f.dys._dsl
    method_5771(): boolean {
        return this.get(field_8176.method_5771) === 1;
    }

    // 855 obf: f.dys._dsn
    method_5772(): boolean {
        return this.get(field_8176.method_5772) === 1;
    }

    // 855 obf: f.dys._dso
    isCubemap(): boolean {
        return this.get(field_8176.isCubemap) === 1;
    }

    // 855 obf: f.dys._duy
    method_5752(): number {
        return this.get(field_8176.speedU);
    }

    // 855 obf: f.dys._duz
    method_5753(): number {
        return this.get(field_8176.speedV);
    }

    // 855 obf: f.dys._rqs
    method_5778(): boolean {
        return this.get(field_8176.field_7548) === 1;
    }

    // 855 obf: f.dys._rqt
    method_5779(): boolean {
        return this.get(field_8176.field_7549) === 1;
    }

    // 855 obf: f.dys._rqu
    method_5780(): boolean {
        return this.get(field_8176.field_7557) === 1;
    }

    // 855 obf: f.dys._rqw
    method_5781(): boolean {
        return this.get(field_8176.field_7558) === 1;
    }

    // 855 obf: f.dys._rqy
    isHdr(): boolean {
        return this.get(field_8176.hdr) === 1;
    }

    // 855 obf: f.dys._dvi
    method_5758(): number {
        return this.get(field_8176.field_7550);
    }

    // 855 obf: f.dys._dvj
    method_5759(): number {
        return this.get(field_8176._internal_dtb);
    }

    // 855 obf: f.dys._rqz
    method_5782(): number {
        return this.get(field_8176.field_7567);
    }

    // 855 obf: f.dys._hyc
    method_5783(): number {
        return this.get(field_8176.field_7570);
    }

    // 855 obf: f.dys._rrb
    method_5784(): number {
        return this.get(field_8176.field_7571);
    }

    // 855 obf: f.dys._rrd
    method_5785(): number {
        return this.get(field_8176.field_7572);
    }

    // 855 obf: f.dys._rrf
    method_5786(): number {
        return this.get(field_8176.field_7573);
    }

    // 855 obf: f.dys._dvs
    getFacetMode(): number {
        return this.get(field_8176.facetMode);
    }

    // 855 obf: f.dys._cyl
    getBlendMode(): number {
        return this.get(field_8176.blendMode);
    }

    // 855 obf: f.dys._dvt
    getAlphaMode(): number {
        return this.get(field_8176.alphaMode);
    }

    // 855 obf: f.dys._dvu
    method_5762(): number {
        return this.get(field_8176.field_7556);
    }

    // 855 obf: f.dys._dvv
    getRepeatS(): number {
        return this.get(field_8176.repeatS);
    }

    // 855 obf: f.dys._dvw
    getRepeatT(): number {
        return this.get(field_8176.repeatT);
    }

    // 855 obf: f.dys._lgs
    method_5745(): boolean {
        return this.get(field_8176.field_7568) === 1;
    }

    // 855 obf: f.dys._rrh
    method_5787(): boolean {
        return this.get(field_8176.field_7569) === 1;
    }

    // 855 obf: f.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_8176.field_7574) === 1;
    }

    // 855 obf: f.dys._rrj
    method_5788(): number {
        return this.get(field_8176.field_7575);
    }

    // 855 obf: f.dys._dwl
    getSaturation(): number {
        return this.get(field_8176.legacyWhiteness);
    }

    // 855 obf: f.dys._dwk
    getLightness(): number {
        return this.get(field_8176.legacyBrightness);
    }

    // 855 obf: f.dys._rrl
    method_5789(): boolean {
        return this.get(field_8176.field_7576) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
