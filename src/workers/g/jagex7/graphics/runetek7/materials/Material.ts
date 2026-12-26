import type { MaterialRaw } from '../../runetek5/MaterialRaw';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 783 obf: g.fhv.c
const field_9179 = {
    // 783 obf: g.fhv._dsh
    materialID: {
        type: BufferHeap.field_8170,
        field_8177: -1
    },
    // 783 obf: g.fhv.size
    size: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsi
    method_6218: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsj
    method_6219: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsl
    method_6220: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsn
    method_6221: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dso
    isCubemap: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsv
    speedU: {
        type: BufferHeap.field_8168,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsx
    speedV: {
        type: BufferHeap.field_8168,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsp
    field_8210: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsr
    field_8211: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtr
    field_8221: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtt
    field_8222: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtk
    hdr: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dsz
    field_8212: {
        type: BufferHeap.field_8168,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtb
    field_8213: {
        type: BufferHeap.field_8168,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqd
    field_8583: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtl
    facetMode: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._czt
    blendMode: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dcd
    alphaMode: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtm
    field_8220: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtn
    repeatS: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dtp
    repeatT: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqf
    field_8584: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqh
    field_8585: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqi
    field_8586: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqj
    field_8587: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rql
    field_8588: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqn
    field_8589: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqo
    field_8590: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqp
    field_8591: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._dui
    legacyWhiteness: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._duh
    legacyBrightness: {
        type: BufferHeap.field_8171,
        field_8177: 0
    },
    // 783 obf: g.fhv._rqr
    field_8592: {
        type: BufferHeap.field_8171,
        field_8177: 0
    }
};
// 783 obf: g.fhv.a
let field_9180: number | undefined = undefined;

// 783 obf: g.fhv
export class Material {
    // 783 obf: g.fhv._ldc
    readonly field_8455: { field_8167: number; field_8183: number };

    // 783 obf: g.fhv.<init>
    constructor(arg0?: MaterialRaw, arg1?: ArrayBuffer) {
        if (field_9180 === undefined) {
            field_9180 = (BufferHeap.method_6172 as ((arg0: typeof field_9179) => number) & typeof BufferHeap.method_6172)(field_9179);
        }
        if (arg0 !== undefined) {
            this.field_8455 = BufferHeap.method_6171(field_9180) as { field_8167: number; field_8183: number };
            (
                BufferHeap.method_6173 as ((arg0: typeof field_9179, arg1: { field_8167: number; field_8183: number }) => void) &
                    typeof BufferHeap.method_6173
            )(field_9179, this.field_8455);
            this.init(arg0);
        } else if (arg1 !== undefined) {
            this.field_8455 = BufferHeap.method_6171(arg1.byteLength) as { field_8167: number; field_8183: number };
            (
                BufferHeap.field_8175!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_8455.field_8167);
        } else {
            throw new Error('2876 ');
        }
    }

    // 783 obf: g.fhv.set
    set(
        arg0: {
            type: typeof BufferHeap.field_8170 | typeof BufferHeap.field_8171 | typeof BufferHeap.field_8168;

            // 783 obf: g._dcy
            field_8172?: Int32Array | Uint32Array | Float32Array;
            // 783 obf: g._ddl
            field_8167?: number;
        },
        arg1: number
    ): void {
        arg0.field_8172![this.field_8455.field_8167 + arg0.field_8167!] = arg1;
    }

    // 783 obf: g.fhv.get
    get(arg0: {
        type: typeof BufferHeap.field_8170 | typeof BufferHeap.field_8171 | typeof BufferHeap.field_8168;

        // 783 obf: g._dcy
        field_8172?: Int32Array | Uint32Array | Float32Array;
        // 783 obf: g._ddl
        field_8167?: number;
    }): number {
        return arg0.field_8172![this.field_8455.field_8167 + arg0.field_8167!];
    }

    // 783 obf: g.fhv._bg
    init(arg0: MaterialRaw): void {
        this.set(field_9179.materialID, arg0.getID());
        this.set(field_9179.size, arg0.getSize());
        this.set(field_9179.method_6218, arg0.method_6192() ? 1 : 0);
        this.set(field_9179.method_6219, arg0.method_6193() ? 1 : 0);
        this.set(field_9179.method_6220, arg0.method_6194() ? 1 : 0);
        this.set(field_9179.method_6221, arg0.method_6195() ? 1 : 0);
        this.set(field_9179.isCubemap, arg0.method_6196() ? 1 : 0);
        this.set(field_9179.speedU, arg0.method_6198() / 64);
        this.set(field_9179.speedV, arg0.method_6199() / 64);
        this.set(field_9179.field_8210, arg0.method_6200() ? 1 : 0);
        this.set(field_9179.field_8211, arg0.method_6201() ? 1 : 0);
        this.set(field_9179.field_8221, arg0.method_6202() ? 1 : 0);
        this.set(field_9179.field_8222, arg0.method_6203() ? 1 : 0);
        this.set(field_9179.hdr, arg0.isHDR() ? 1 : 0);
        this.set(field_9179.field_8212, arg0.method_6204());
        this.set(field_9179.field_8213, arg0.method_6205());
        this.set(field_9179.field_8583, ((arg0.method_6206() & 0xffffff) << 8) | ((arg0.method_6206() >> 24) & 255));
        this.set(field_9179.field_8586, ((arg0.method_6207() & 0xffffff) << 8) | ((arg0.method_6207() >> 24) & 255));
        this.set(field_9179.field_8587, ((arg0.method_6208() & 0xffffff) << 8) | ((arg0.method_6208() >> 24) & 255));
        this.set(field_9179.field_8588, ((arg0.method_6209() & 0xffffff) << 8) | ((arg0.method_6209() >> 24) & 255));
        this.set(field_9179.field_8589, ((arg0.method_6210() & 0xffffff) << 8) | ((arg0.method_6210() >> 24) & 255));
        this.set(field_9179.facetMode, arg0.getFacetMode());
        this.set(field_9179.blendMode, arg0.getBlendMode());
        this.set(field_9179.alphaMode, arg0.getAlphaMode());
        this.set(field_9179.field_8220, arg0.method_6211());
        this.set(field_9179.repeatS, arg0.getRepeatS());
        this.set(field_9179.repeatT, arg0.getRepeatT());
        this.set(field_9179.field_8584, arg0.isHighDetail() ? 0 : 1);
        this.set(field_9179.field_8585, 0);
        this.set(field_9179.field_8590, arg0.method_6212() ? 1 : 0);
        this.set(field_9179.field_8591, (ColourUtils.method_6469(arg0.getAverageColour()) << 8) | 255);
        this.set(field_9179.legacyWhiteness, arg0.getSaturation());
        this.set(field_9179.legacyBrightness, arg0.getLightness());
        this.set(field_9179.field_8592, arg0.isLowDetail() ? 1 : 0);
    }

    // 783 obf: g.fhv._rv
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_8172!.slice(this.field_8455.field_8167 * 4, this.field_8455.field_8167 * 4 + this.field_8455.field_8183)
        );
    }

    // 783 obf: g.fhv._bjx
    getID(): number {
        return this.get(field_9179.materialID);
    }

    // 783 obf: g.fhv.getSize
    getSize(): number {
        return this.get(field_9179.size);
    }

    // 783 obf: g.fhv._dsi
    method_6218(): boolean {
        return this.get(field_9179.method_6218) === 1;
    }

    // 783 obf: g.fhv._dsj
    method_6219(): boolean {
        return this.get(field_9179.method_6219) === 1;
    }

    // 783 obf: g.fhv._dsl
    method_6220(): boolean {
        return this.get(field_9179.method_6220) === 1;
    }

    // 783 obf: g.fhv._dsn
    method_6221(): boolean {
        return this.get(field_9179.method_6221) === 1;
    }

    // 783 obf: g.fhv._dso
    isCubemap(): boolean {
        return this.get(field_9179.isCubemap) === 1;
    }

    // 783 obf: g.fhv._duy
    method_6198(): number {
        return this.get(field_9179.speedU);
    }

    // 783 obf: g.fhv._duz
    method_6199(): number {
        return this.get(field_9179.speedV);
    }

    // 783 obf: g.fhv._rqs
    method_6474(): boolean {
        return this.get(field_9179.field_8210) === 1;
    }

    // 783 obf: g.fhv._rqt
    method_6475(): boolean {
        return this.get(field_9179.field_8211) === 1;
    }

    // 783 obf: g.fhv._rqu
    method_6476(): boolean {
        return this.get(field_9179.field_8221) === 1;
    }

    // 783 obf: g.fhv._rqw
    method_6477(): boolean {
        return this.get(field_9179.field_8222) === 1;
    }

    // 783 obf: g.fhv._rqy
    isHdr(): boolean {
        return this.get(field_9179.hdr) === 1;
    }

    // 783 obf: g.fhv._dvi
    method_6204(): number {
        return this.get(field_9179.field_8212);
    }

    // 783 obf: g.fhv._dvj
    method_6205(): number {
        return this.get(field_9179.field_8213);
    }

    // 783 obf: g.fhv._rqz
    method_6478(): number {
        return this.get(field_9179.field_8583);
    }

    // 783 obf: g.fhv._hyc
    method_6479(): number {
        return this.get(field_9179.field_8586);
    }

    // 783 obf: g.fhv._rrb
    method_6480(): number {
        return this.get(field_9179.field_8587);
    }

    // 783 obf: g.fhv._rrd
    method_6481(): number {
        return this.get(field_9179.field_8588);
    }

    // 783 obf: g.fhv._rrf
    method_6482(): number {
        return this.get(field_9179.field_8589);
    }

    // 783 obf: g.fhv._dvs
    getFacetMode(): number {
        return this.get(field_9179.facetMode);
    }

    // 783 obf: g.fhv._cyl
    getBlendMode(): number {
        return this.get(field_9179.blendMode);
    }

    // 783 obf: g.fhv._dvt
    getAlphaMode(): number {
        return this.get(field_9179.alphaMode);
    }

    // 783 obf: g.fhv._dvu
    method_6211(): number {
        return this.get(field_9179.field_8220);
    }

    // 783 obf: g.fhv._dvv
    getRepeatS(): number {
        return this.get(field_9179.repeatS);
    }

    // 783 obf: g.fhv._dvw
    getRepeatT(): number {
        return this.get(field_9179.repeatT);
    }

    // 783 obf: g.fhv._rrg
    method_6235(): boolean {
        return this.get(field_9179.field_8584) === 1;
    }

    // 783 obf: g.fhv._rrh
    method_6483(): boolean {
        return this.get(field_9179.field_8585) === 1;
    }

    // 783 obf: g.fhv._dtu
    isLegacyMaterial(): boolean {
        return this.get(field_9179.field_8590) === 1;
    }

    // 783 obf: g.fhv._rrj
    method_6484(): number {
        return this.get(field_9179.field_8591);
    }

    // 783 obf: g.fhv._dwl
    getSaturation(): number {
        return this.get(field_9179.legacyWhiteness);
    }

    // 783 obf: g.fhv._internal_dwk
    getLightness(): number {
        return this.get(field_9179.legacyBrightness);
    }

    // 783 obf: g.fhv._rrl
    method_6485(): boolean {
        return this.get(field_9179.field_8592) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
