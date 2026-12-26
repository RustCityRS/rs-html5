import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// Candidate method: _bf = init

// 858 obf: bootstrap.hc.c
const field_2822 = {
    // 858 obf: bootstrap.hc._dak
    materialID: {
        type: BufferHeap.field_10,
        field_17: -1
    },
    // 858 obf: bootstrap.hc.size
    size: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dal
    method_125: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dam
    method_126: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dao
    method_127: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._daq
    method_128: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._das
    isCubemap: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dax
    speedU: {
        type: BufferHeap.field_8,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._daz
    speedV: {
        type: BufferHeap.field_8,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dat
    field_234: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dav
    field_235: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbx
    field_244: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbz
    field_245: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbo
    hdr: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbb
    field_236: {
        type: BufferHeap.field_8,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbd
    field_237: {
        type: BufferHeap.field_8,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfd
    field_382: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbq
    facetMode: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbs
    blendMode: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._cvo
    alphaMode: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbu
    field_243: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbv
    repeatS: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dbw
    repeatT: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfe
    field_383: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfg
    field_384: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfh
    field_385: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfj
    field_386: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfk
    field_387: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfm
    field_388: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfo
    field_389: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfp
    field_390: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dcn
    legacyWhiteness: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._dcl
    legacyBrightness: {
        type: BufferHeap.field_11,
        field_17: 0
    },
    // 858 obf: bootstrap.hc._lfr
    field_391: {
        type: BufferHeap.field_11,
        field_17: 0
    }
};
// 858 obf: bootstrap.hc.a
let field_2823: number | undefined = undefined;

// 858 obf: bootstrap.hc
export class Material {
    // 858 obf: bootstrap.hc._lfs
    readonly field_381: { field_7: number; field_23: number };

    // 858 obf: bootstrap.hc.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_2823 === undefined) {
            field_2823 = (BufferHeap.method_9 as ((arg0: typeof field_2822) => number) & typeof BufferHeap.method_9)(field_2822);
        }
        if (arg0 !== undefined) {
            this.field_381 = BufferHeap.method_8(field_2823) as { field_7: number; field_23: number };
            (
                BufferHeap.method_10 as ((arg0: typeof field_2822, arg1: { field_7: number; field_23: number }) => void) &
                    typeof BufferHeap.method_10
            )(field_2822, this.field_381);
            this.method_7(arg0);
        } else if (arg1 !== undefined) {
            this.field_381 = BufferHeap.method_8(arg1.byteLength) as { field_7: number; field_23: number };
            (
                BufferHeap.field_15!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_381.field_7);
        } else {
            throw new Error('1288 ');
        }
    }

    // 858 obf: bootstrap.hc.set
    set(
        arg0: {
            type: typeof BufferHeap.field_10 | typeof BufferHeap.field_11 | typeof BufferHeap.field_8;

            // 858 obf: bootstrap._cwg
            field_12?: Int32Array | Uint32Array | Float32Array;
            // 858 obf: bootstrap._cwv
            field_7?: number;
        },
        arg1: number
    ): void {
        arg0.field_12![this.field_381.field_7 + arg0.field_7!] = arg1;
    }

    // 858 obf: bootstrap.hc.get
    get(arg0: {
        type: typeof BufferHeap.field_10 | typeof BufferHeap.field_11 | typeof BufferHeap.field_8;

        // 858 obf: bootstrap._cwg
        field_12?: Int32Array | Uint32Array | Float32Array;
        // 858 obf: bootstrap._cwv
        field_7?: number;
    }): number {
        return arg0.field_12![this.field_381.field_7 + arg0.field_7!];
    }

    // 858 obf: bootstrap.hc._bf
    method_7(arg0: MaterialRaw): void {
        this.set(field_2822.materialID, arg0.getID());
        this.set(field_2822.size, arg0.getSize());
        this.set(field_2822.method_125, arg0.method_99() ? 1 : 0);
        this.set(field_2822.method_126, arg0.method_100() ? 1 : 0);
        this.set(field_2822.method_127, arg0.method_101() ? 1 : 0);
        this.set(field_2822.method_128, arg0.method_102() ? 1 : 0);
        this.set(field_2822.isCubemap, arg0.method_103() ? 1 : 0);
        this.set(field_2822.speedU, arg0.method_105() / 64);
        this.set(field_2822.speedV, arg0.method_106() / 64);
        this.set(field_2822.field_234, arg0.method_107() ? 1 : 0);
        this.set(field_2822.field_235, arg0.method_108() ? 1 : 0);
        this.set(field_2822.field_244, arg0.method_109() ? 1 : 0);
        this.set(field_2822.field_245, arg0.method_110() ? 1 : 0);
        this.set(field_2822.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_2822.field_236, arg0.method_111());
        this.set(field_2822.field_237, arg0.method_112());
        this.set(field_2822.field_382, ((arg0.method_113() & 0xffffff) << 8) | ((arg0.method_113() >> 24) & 255));
        this.set(field_2822.field_385, ((arg0.method_114() & 0xffffff) << 8) | ((arg0.method_114() >> 24) & 255));
        this.set(field_2822.field_386, ((arg0.method_115() & 0xffffff) << 8) | ((arg0.method_115() >> 24) & 255));
        this.set(field_2822.field_387, ((arg0.method_116() & 0xffffff) << 8) | ((arg0.method_116() >> 24) & 255));
        this.set(field_2822.field_388, ((arg0.method_117() & 0xffffff) << 8) | ((arg0.method_117() >> 24) & 255));
        this.set(field_2822.facetMode, arg0.getFacetMode());
        this.set(field_2822.blendMode, arg0.getBlendMode());
        this.set(field_2822.alphaMode, arg0.getAlphaMode());
        this.set(field_2822.field_243, arg0.method_118());
        this.set(field_2822.repeatS, arg0.getRepeatS());
        this.set(field_2822.repeatT, arg0.getRepeatT());
        this.set(field_2822.field_383, arg0.isHighDetail() ? 0 : 1);
        this.set(field_2822.field_384, 0);
        this.set(field_2822.field_389, arg0.method_119() ? 1 : 0);
        this.set(field_2822.field_390, (ColourUtils.method_241(arg0.getAverageColour()) << 8) | 255);
        this.set(field_2822.legacyWhiteness, arg0.getSaturation());
        this.set(field_2822.legacyBrightness, arg0.getLightness());
        this.set(field_2822.field_391, arg0.isLowDetail() ? 1 : 0);
    }

    // 858 obf: bootstrap.hc._bdb
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_12!.slice(this.field_381.field_7 * 4, this.field_381.field_7 * 4 + this.field_381.field_23)
        );
    }

    // 858 obf: bootstrap.hc._bfv
    getID(): number {
        return this.get(field_2822.materialID);
    }

    // 858 obf: bootstrap.hc.getSize
    getSize(): number {
        return this.get(field_2822.size);
    }

    // 858 obf: bootstrap.hc._dal
    method_125(): boolean {
        return this.get(field_2822.method_125) === 1;
    }

    // 858 obf: bootstrap.hc._dam
    method_126(): boolean {
        return this.get(field_2822.method_126) === 1;
    }

    // 858 obf: bootstrap.hc._dao
    method_127(): boolean {
        return this.get(field_2822.method_127) === 1;
    }

    // 858 obf: bootstrap.hc._daq
    method_128(): boolean {
        return this.get(field_2822.method_128) === 1;
    }

    // 858 obf: bootstrap.hc._das
    isCubemap(): boolean {
        return this.get(field_2822.isCubemap) === 1;
    }

    // 858 obf: bootstrap.hc._dda
    method_105(): number {
        return this.get(field_2822.speedU);
    }

    // 858 obf: bootstrap.hc._ddb
    method_106(): number {
        return this.get(field_2822.speedV);
    }

    // 858 obf: bootstrap.hc._lfu
    method_246(): boolean {
        return this.get(field_2822.field_234) === 1;
    }

    // 858 obf: bootstrap.hc._lfw
    method_247(): boolean {
        return this.get(field_2822.field_235) === 1;
    }

    // 858 obf: bootstrap.hc._lfx
    method_248(): boolean {
        return this.get(field_2822.field_244) === 1;
    }

    // 858 obf: bootstrap.hc._lfy
    method_249(): boolean {
        return this.get(field_2822.field_245) === 1;
    }

    // 858 obf: bootstrap.hc._lfz
    isHdr(): boolean {
        return this.get(field_2822.hdr) === 1;
    }

    // 858 obf: bootstrap.hc._ddi
    method_111(): number {
        return this.get(field_2822.field_236);
    }

    // 858 obf: bootstrap.hc._ddj
    method_112(): number {
        return this.get(field_2822.field_237);
    }

    // 858 obf: bootstrap.hc._lgb
    method_250(): number {
        return this.get(field_2822.field_382);
    }

    // 858 obf: bootstrap.hc._fzs
    method_251(): number {
        return this.get(field_2822.field_385);
    }

    // 858 obf: bootstrap.hc._lgd
    method_252(): number {
        return this.get(field_2822.field_386);
    }

    // 858 obf: bootstrap.hc._lge
    method_253(): number {
        return this.get(field_2822.field_387);
    }

    // 858 obf: bootstrap.hc._lgg
    method_254(): number {
        return this.get(field_2822.field_388);
    }

    // 858 obf: bootstrap.hc._ddr
    getFacetMode(): number {
        return this.get(field_2822.facetMode);
    }

    // 858 obf: bootstrap.hc._ddt
    getBlendMode(): number {
        return this.get(field_2822.blendMode);
    }

    // 858 obf: bootstrap.hc._ddu
    getAlphaMode(): number {
        return this.get(field_2822.alphaMode);
    }

    // 858 obf: bootstrap.hc._ddv
    method_118(): number {
        return this.get(field_2822.field_243);
    }

    // 858 obf: bootstrap.hc._ddw
    getRepeatS(): number {
        return this.get(field_2822.repeatS);
    }

    // 858 obf: bootstrap.hc._ddx
    getRepeatT(): number {
        return this.get(field_2822.repeatT);
    }

    // 858 obf: bootstrap.hc._lgh
    method_255(): boolean {
        return this.get(field_2822.field_383) === 1;
    }

    // 858 obf: bootstrap.hc._lgj
    method_256(): boolean {
        return this.get(field_2822.field_384) === 1;
    }

    // 858 obf: bootstrap.hc._dcb
    isLegacyMaterial(): boolean {
        return this.get(field_2822.field_389) === 1;
    }

    // 858 obf: bootstrap.hc._lgl
    method_257(): number {
        return this.get(field_2822.field_390);
    }

    // 858 obf: bootstrap.hc._deo
    getSaturation(): number {
        return this.get(field_2822.legacyWhiteness);
    }

    // 858 obf: bootstrap.hc._dem
    getLightness(): number {
        return this.get(field_2822.legacyBrightness);
    }

    // 858 obf: bootstrap.hc._lgn
    method_258(): boolean {
        return this.get(field_2822.field_391) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
