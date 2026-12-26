import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 831 obf: d.dys.c
const field_8248 = {
    // 831 obf: d.dys._dsh
    materialID: {
        type: BufferHeap.field_7214,
        field_7221: -1
    },
    // 831 obf: d.dys.size
    size: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dsi
    method_5748: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dsj
    method_5749: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dsl
    method_5750: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dsn
    method_5751: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dso
    isCubemap: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dsv
    speedU: {
        type: BufferHeap.field_7212,
        field_7221: 0
    },
    // 831 obf: d.dys._dsx
    speedV: {
        type: BufferHeap.field_7212,
        field_7221: 0
    },
    // 831 obf: d.dys._dbh
    field_7618: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dbi
    field_7619: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dtr
    field_7628: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dtt
    field_7629: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dtk
    hdr: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dsz
    field_7620: {
        type: BufferHeap.field_7212,
        field_7221: 0
    },
    // 831 obf: d.dys._dtb
    field_7621: {
        type: BufferHeap.field_7212,
        field_7221: 0
    },
    // 831 obf: d.dys._rqd
    field_7638: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dtl
    facetMode: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dbz
    blendMode: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._cvj
    alphaMode: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dcb
    field_7627: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dtn
    repeatS: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dtp
    repeatT: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqf
    field_7639: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqh
    field_7640: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqi
    field_7641: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqj
    field_7642: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rql
    field_7643: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqn
    field_7644: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqo
    field_7645: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqp
    field_7646: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._dui
    legacyWhiteness: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._duh
    legacyBrightness: {
        type: BufferHeap.field_7215,
        field_7221: 0
    },
    // 831 obf: d.dys._rqr
    field_7647: {
        type: BufferHeap.field_7215,
        field_7221: 0
    }
};
// 831 obf: d.dys.a
let field_8249: number | undefined = undefined;

// 831 obf: d.dys
export class Material {
    // 831 obf: d.dys._ldc
    readonly field_7529: { field_7211: number; field_7227: number };

    // 831 obf: d.dys.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_8249 === undefined) {
            field_8249 = (BufferHeap.method_5431 as ((arg0: typeof field_8248) => number) & typeof BufferHeap.method_5431)(field_8248);
        }
        if (arg0 !== undefined) {
            this.field_7529 = BufferHeap.method_5430(field_8249) as { field_7211: number; field_7227: number };
            (
                BufferHeap.method_5432 as ((arg0: typeof field_8248, arg1: { field_7211: number; field_7227: number }) => void) &
                    typeof BufferHeap.method_5432
            )(field_8248, this.field_7529);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_7529 = BufferHeap.method_5430(arg1.byteLength) as { field_7211: number; field_7227: number };
            (
                BufferHeap.field_7219!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_7529.field_7211);
        } else {
            throw new Error('2152 ');
        }
    }

    // 831 obf: d.dys.set
    set(
        arg0: {
            type: typeof BufferHeap.field_7214 | typeof BufferHeap.field_7215 | typeof BufferHeap.field_7212;

            // 831 obf: d._dcy
            field_7216?: Int32Array | Uint32Array | Float32Array;
            // 831 obf: d._ddl
            field_7211?: number;
        },
        arg1: number
    ): void {
        arg0.field_7216![this.field_7529.field_7211 + arg0.field_7211!] = arg1;
    }

    // 831 obf: d.dys.get
    get(arg0: {
        type: typeof BufferHeap.field_7214 | typeof BufferHeap.field_7215 | typeof BufferHeap.field_7212;

        // 831 obf: d._dcy
        field_7216?: Int32Array | Uint32Array | Float32Array;
        // 831 obf: d._ddl
        field_7211?: number;
    }): number {
        return arg0.field_7216![this.field_7529.field_7211 + arg0.field_7211!];
    }

    // 831 obf: d.dys._bg
    init(arg0: MaterialRaw): void {
        this.set(field_8248.materialID, arg0.getID());
        this.set(field_8248.size, arg0.getSize());
        this.set(field_8248.method_5748, arg0.method_5725() ? 1 : 0);
        this.set(field_8248.method_5749, arg0.method_5726() ? 1 : 0);
        this.set(field_8248.method_5750, arg0.method_5727() ? 1 : 0);
        this.set(field_8248.method_5751, arg0.method_5728() ? 1 : 0);
        this.set(field_8248.isCubemap, arg0.method_5729() ? 1 : 0);
        this.set(field_8248.speedU, arg0.method_5731() / 64);
        this.set(field_8248.speedV, arg0.method_5732() / 64);
        this.set(field_8248.field_7618, arg0.method_5733() ? 1 : 0);
        this.set(field_8248.field_7619, arg0.method_5734() ? 1 : 0);
        this.set(field_8248.field_7628, arg0.method_5735() ? 1 : 0);
        this.set(field_8248.field_7629, arg0.method_5736() ? 1 : 0);
        this.set(field_8248.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_8248.field_7620, arg0.method_5737());
        this.set(field_8248.field_7621, arg0.method_5738());
        this.set(field_8248.field_7638, ((arg0.method_5739() & 0xffffff) << 8) | ((arg0.method_5739() >> 24) & 255));
        this.set(field_8248.field_7641, ((arg0.method_5662() & 0xffffff) << 8) | ((arg0.method_5662() >> 24) & 255));
        this.set(field_8248.field_7642, ((arg0.method_5663() & 0xffffff) << 8) | ((arg0.method_5663() >> 24) & 255));
        this.set(field_8248.field_7643, ((arg0.method_5661() & 0xffffff) << 8) | ((arg0.method_5661() >> 24) & 255));
        this.set(field_8248.field_7644, ((arg0.method_5740() & 0xffffff) << 8) | ((arg0.method_5740() >> 24) & 255));
        this.set(field_8248.facetMode, arg0.getFacetMode());
        this.set(field_8248.blendMode, arg0.getBlendMode());
        this.set(field_8248.alphaMode, arg0.getAlphaMode());
        this.set(field_8248.field_7627, arg0.method_5741());
        this.set(field_8248.repeatS, arg0.getRepeatS());
        this.set(field_8248.repeatT, arg0.getRepeatT());
        this.set(field_8248.field_7639, arg0.isHighDetail() ? 0 : 1);
        this.set(field_8248.field_7640, 0);
        this.set(field_8248.field_7645, arg0.method_5742() ? 1 : 0);
        this.set(field_8248.field_7646, (ColourUtils.method_5752(arg0.getAverageColour()) << 8) | 255);
        this.set(field_8248.legacyWhiteness, arg0.getSaturation());
        this.set(field_8248.legacyBrightness, arg0.getLightness());
        this.set(field_8248.field_7647, arg0.isLowDetail() ? 1 : 0);
    }

    // 831 obf: d.dys._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_7216!.slice(this.field_7529.field_7211 * 4, this.field_7529.field_7211 * 4 + this.field_7529.field_7227)
        );
    }

    // 831 obf: d.dys._bjx
    getID(): number {
        return this.get(field_8248.materialID);
    }

    // 831 obf: d.dys.getSize
    getSize(): number {
        return this.get(field_8248.size);
    }

    // 831 obf: d.dys._dsi
    method_5748(): boolean {
        return this.get(field_8248.method_5748) === 1;
    }

    // 831 obf: d.dys._dsj
    method_5749(): boolean {
        return this.get(field_8248.method_5749) === 1;
    }

    // 831 obf: d.dys._dsl
    method_5750(): boolean {
        return this.get(field_8248.method_5750) === 1;
    }

    // 831 obf: d.dys._dsn
    method_5751(): boolean {
        return this.get(field_8248.method_5751) === 1;
    }

    // 831 obf: d.dys._dso
    isCubemap(): boolean {
        return this.get(field_8248.isCubemap) === 1;
    }

    // 831 obf: d.dys._duy
    method_5731(): number {
        return this.get(field_8248.speedU);
    }

    // 831 obf: d.dys._duz
    method_5732(): number {
        return this.get(field_8248.speedV);
    }

    // 831 obf: d.dys._rqs
    method_5757(): boolean {
        return this.get(field_8248.field_7618) === 1;
    }

    // 831 obf: d.dys._rqt
    method_5758(): boolean {
        return this.get(field_8248.field_7619) === 1;
    }

    // 831 obf: d.dys._rqu
    method_5759(): boolean {
        return this.get(field_8248.field_7628) === 1;
    }

    // 831 obf: d.dys._rqw
    method_5760(): boolean {
        return this.get(field_8248.field_7629) === 1;
    }

    // 831 obf: d.dys._rqy
    isHdr(): boolean {
        return this.get(field_8248.hdr) === 1;
    }

    // 831 obf: d.dys._dvi
    method_5737(): number {
        return this.get(field_8248.field_7620);
    }

    // 831 obf: d.dys._dvj
    method_5738(): number {
        return this.get(field_8248.field_7621);
    }

    // 831 obf: d.dys._rqz
    method_5761(): number {
        return this.get(field_8248.field_7638);
    }

    // 831 obf: d.dys._hyc
    method_5762(): number {
        return this.get(field_8248.field_7641);
    }

    // 831 obf: d.dys._rrb
    method_5763(): number {
        return this.get(field_8248.field_7642);
    }

    // 831 obf: d.dys._rrd
    method_5764(): number {
        return this.get(field_8248.field_7643);
    }

    // 831 obf: d.dys._rrf
    method_5765(): number {
        return this.get(field_8248.field_7644);
    }

    // 831 obf: d.dys._dvs
    getFacetMode(): number {
        return this.get(field_8248.facetMode);
    }

    // 831 obf: d.dys._cyl
    getBlendMode(): number {
        return this.get(field_8248.blendMode);
    }

    // 831 obf: d.dys._dvt
    getAlphaMode(): number {
        return this.get(field_8248.alphaMode);
    }

    // 831 obf: d.dys._dvu
    method_5741(): number {
        return this.get(field_8248.field_7627);
    }

    // 831 obf: d.dys._dvv
    getRepeatS(): number {
        return this.get(field_8248.repeatS);
    }

    // 831 obf: d.dys._dvw
    getRepeatT(): number {
        return this.get(field_8248.repeatT);
    }

    // 831 obf: d.dys._lhv
    method_5724(): boolean {
        return this.get(field_8248.field_7639) === 1;
    }

    // 831 obf: d.dys._rrh
    method_5766(): boolean {
        return this.get(field_8248.field_7640) === 1;
    }

    // 831 obf: d.dys._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_8248.field_7645) === 1;
    }

    // 831 obf: d.dys._rrj
    method_5767(): number {
        return this.get(field_8248.field_7646);
    }

    // 831 obf: d.dys._dwl
    getSaturation(): number {
        return this.get(field_8248.legacyWhiteness);
    }

    // 831 obf: d.dys._dwk
    getLightness(): number {
        return this.get(field_8248.legacyBrightness);
    }

    // 831 obf: d.dys._rrl
    method_5768(): boolean {
        return this.get(field_8248.field_7647) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
