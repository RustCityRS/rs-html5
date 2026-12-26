import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 854 obf: f.dys.c
const field_8184 = {
    // 854 obf: f.dys._dsh
    materialID: {
        type: BufferHeap.field_7151,
        field_7158: -1
    },
    // 854 obf: f.dys.size
    size: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dsi
    method_5762: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dsj
    method_5763: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dsl
    method_5764: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dsn
    method_5765: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dso
    isCubemap: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dsv
    speedU: {
        type: BufferHeap.field_7149,
        field_7158: 0
    },
    // 854 obf: f.dys._dsx
    speedV: {
        type: BufferHeap.field_7149,
        field_7158: 0
    },
    // 854 obf: f.dys._daj
    field_7555: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dak
    field_7556: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dtr
    field_7565: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dtt
    field_7566: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dtk
    hdr: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dsz
    field_7557: {
        type: BufferHeap.field_7149,
        field_7158: 0
    },
    // 854 obf: f.dys._dtb
    field_7558: {
        type: BufferHeap.field_7149,
        field_7158: 0
    },
    // 854 obf: f.dys._rqd
    field_7575: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dtl
    facetMode: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dbe
    blendMode: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._cvg
    alphaMode: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dbg
    field_7564: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dtn
    repeatS: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dtp
    repeatT: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqf
    field_7576: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqh
    field_7577: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqi
    field_7578: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqj
    field_7579: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rql
    field_7580: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqn
    field_7581: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqo
    field_7582: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqp
    field_7583: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_7152,
        field_7158: 0
    },
    // 854 obf: f.dys._rqr
    field_7584: {
        type: BufferHeap.field_7152,
        field_7158: 0
    }
};
// 854 obf: f.dys.a
let field_8185: number | undefined = undefined;

// 854 obf: f.dys
export class Material {
    // 854 obf: f.dys._ldc
    readonly field_7463: { field_7148: number; field_7164: number };

    // 854 obf: f.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_8185 === undefined) {
            field_8185 = (BufferHeap.method_5440 as ((arg0: typeof field_8184) => number) & typeof BufferHeap.method_5440)(field_8184);
        }
        if (arg0 !== undefined) {
            this.field_7463 = BufferHeap.method_5439(field_8185) as { field_7148: number; field_7164: number };
            (
                BufferHeap.method_5441 as ((arg0: typeof field_8184, arg1: { field_7148: number; field_7164: number }) => void) &
                    typeof BufferHeap.method_5441
            )(field_8184, this.field_7463);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7463 = BufferHeap.method_5439(arg1.byteLength) as { field_7148: number; field_7164: number };
            (
                BufferHeap.field_7156!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7463.field_7148);
        } else {
            throw new Error('2152 ');
        }
    }

    // 854 obf: f.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_7151 | typeof BufferHeap.field_7152 | typeof BufferHeap.field_7149;

            // 854 obf: f._dcy
            field_7153?: Int32Array | Uint32Array | Float32Array;
            // 854 obf: f._ddl
            field_7148?: number;
        },
        arg1: number
    ): void {
        arg0.field_7153![this.field_7463.field_7148 + arg0.field_7148!] = arg1;
    }

    // 854 obf: f.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_7151 | typeof BufferHeap.field_7152 | typeof BufferHeap.field_7149;

        // 854 obf: f._dcy
        field_7153?: Int32Array | Uint32Array | Float32Array;
        // 854 obf: f._ddl
        field_7148?: number;
    }): number {
        return arg0.field_7153![this.field_7463.field_7148 + arg0.field_7148!];
    }

    // 854 obf: f.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_8184.materialID, arg0.getID());
        this.set(field_8184.size, arg0.getSize());
        this.set(field_8184.method_5762, arg0.method_5739() ? 1 : 0);
        this.set(field_8184.method_5763, arg0.method_5740() ? 1 : 0);
        this.set(field_8184.method_5764, arg0.method_5741() ? 1 : 0);
        this.set(field_8184.method_5765, arg0.method_5742() ? 1 : 0);
        this.set(field_8184.isCubemap, arg0.method_5743() ? 1 : 0);
        this.set(field_8184.speedU, arg0.method_5745() / 64);
        this.set(field_8184.speedV, arg0.method_5746() / 64);
        this.set(field_8184.field_7555, arg0.method_5747() ? 1 : 0);
        this.set(field_8184.field_7556, arg0.method_5748() ? 1 : 0);
        this.set(field_8184.field_7565, arg0.method_5749() ? 1 : 0);
        this.set(field_8184.field_7566, arg0.method_5750() ? 1 : 0);
        this.set(field_8184.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_8184.field_7557, arg0.method_5751());
        this.set(field_8184.field_7558, arg0.method_5752());
        this.set(field_8184.field_7575, ((arg0.method_5753() & 0xffffff) << 8) | ((arg0.method_5753() >> 24) & 255));
        this.set(field_8184.field_7578, ((arg0.method_5673() & 0xffffff) << 8) | ((arg0.method_5673() >> 24) & 255));
        this.set(field_8184.field_7579, ((arg0.method_5674() & 0xffffff) << 8) | ((arg0.method_5674() >> 24) & 255));
        this.set(field_8184.field_7580, ((arg0.method_5672() & 0xffffff) << 8) | ((arg0.method_5672() >> 24) & 255));
        this.set(field_8184.field_7581, ((arg0.method_5754() & 0xffffff) << 8) | ((arg0.method_5754() >> 24) & 255));
        this.set(field_8184.facetMode, arg0.getFacetMode());
        this.set(field_8184.blendMode, arg0.getBlendMode());
        this.set(field_8184.alphaMode, arg0.getAlphaMode());
        this.set(field_8184.field_7564, arg0.method_5755());
        this.set(field_8184.repeatS, arg0.getRepeatS());
        this.set(field_8184.repeatT, arg0.getRepeatT());
        this.set(field_8184.field_7576, arg0.isHighDetail() ? 0 : 1);
        this.set(field_8184.field_7577, 0);
        this.set(field_8184.field_7582, arg0.method_5756() ? 1 : 0);
        this.set(field_8184.field_7583, (ColourUtils.method_5766(arg0.getAverageColour()) << 8) | 255);
        this.set(field_8184.legacyWhiteness, arg0.getSaturation());
        this.set(field_8184.legacyBrightness, arg0.getLightness());
        this.set(field_8184.field_7584, arg0.isLowDetail() ? 1 : 0);
    }

    // 854 obf: f.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_7153!.slice(this.field_7463.field_7148 * 4, this.field_7463.field_7148 * 4 + this.field_7463.field_7164)
        );
    }

    // 854 obf: f.dys._bjx
    getID(): number {
        return this.get(field_8184.materialID);
    }

    // 854 obf: f.dys.getSize
    getSize(): number {
        return this.get(field_8184.size);
    }

    // 854 obf: f.dys._dsi
    method_5762(): boolean {
        return this.get(field_8184.method_5762) === 1;
    }

    // 854 obf: f.dys._dsj
    method_5763(): boolean {
        return this.get(field_8184.method_5763) === 1;
    }

    // 854 obf: f.dys._dsl
    method_5764(): boolean {
        return this.get(field_8184.method_5764) === 1;
    }

    // 854 obf: f.dys._dsn
    method_5765(): boolean {
        return this.get(field_8184.method_5765) === 1;
    }

    // 854 obf: f.dys._dso
    isCubemap(): boolean {
        return this.get(field_8184.isCubemap) === 1;
    }

    // 854 obf: f.dys._duy
    method_5745(): number {
        return this.get(field_8184.speedU);
    }

    // 854 obf: f.dys._duz
    method_5746(): number {
        return this.get(field_8184.speedV);
    }

    // 854 obf: f.dys._rqs
    method_5771(): boolean {
        return this.get(field_8184.field_7555) === 1;
    }

    // 854 obf: f.dys._rqt
    method_5772(): boolean {
        return this.get(field_8184.field_7556) === 1;
    }

    // 854 obf: f.dys._rqu
    method_5773(): boolean {
        return this.get(field_8184.field_7565) === 1;
    }

    // 854 obf: f.dys._rqw
    method_5774(): boolean {
        return this.get(field_8184.field_7566) === 1;
    }

    // 854 obf: f.dys._rqy
    isHdr(): boolean {
        return this.get(field_8184.hdr) === 1;
    }

    // 854 obf: f.dys._dvi
    method_5751(): number {
        return this.get(field_8184.field_7557);
    }

    // 854 obf: f.dys._dvj
    method_5752(): number {
        return this.get(field_8184.field_7558);
    }

    // 854 obf: f.dys._rqz
    method_5775(): number {
        return this.get(field_8184.field_7575);
    }

    // 854 obf: f.dys._hyc
    method_5776(): number {
        return this.get(field_8184.field_7578);
    }

    // 854 obf: f.dys._rrb
    method_5777(): number {
        return this.get(field_8184.field_7579);
    }

    // 854 obf: f.dys._rrd
    method_5778(): number {
        return this.get(field_8184.field_7580);
    }

    // 854 obf: f.dys._rrf
    method_5779(): number {
        return this.get(field_8184.field_7581);
    }

    // 854 obf: f.dys._dvs
    getFacetMode(): number {
        return this.get(field_8184.facetMode);
    }

    // 854 obf: f.dys._cyl
    getBlendMode(): number {
        return this.get(field_8184.blendMode);
    }

    // 854 obf: f.dys._dvt
    getAlphaMode(): number {
        return this.get(field_8184.alphaMode);
    }

    // 854 obf: f.dys._dvu
    method_5755(): number {
        return this.get(field_8184.field_7564);
    }

    // 854 obf: f.dys._dvv
    getRepeatS(): number {
        return this.get(field_8184.repeatS);
    }

    // 854 obf: f.dys._dvw
    getRepeatT(): number {
        return this.get(field_8184.repeatT);
    }

    // 854 obf: f.dys._lgl
    method_5738(): boolean {
        return this.get(field_8184.field_7576) === 1;
    }

    // 854 obf: f.dys._rrh
    method_5780(): boolean {
        return this.get(field_8184.field_7577) === 1;
    }

    // 854 obf: f.dys._internal_dtu
    isLegacyMaterial(): boolean {
        return this.get(field_8184.field_7582) === 1;
    }

    // 854 obf: f.dys._rrj
    method_5781(): number {
        return this.get(field_8184.field_7583);
    }

    // 854 obf: f.dys._dwl
    getSaturation(): number {
        return this.get(field_8184.legacyWhiteness);
    }

    // 854 obf: f.dys._dwk
    getLightness(): number {
        return this.get(field_8184.legacyBrightness);
    }

    // 854 obf: f.dys._rrl
    method_5782(): boolean {
        return this.get(field_8184.field_7584) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
