import type { class_97 } from '../../../unidentified/class_97';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// Candidate method: _bg = init

// 854 obf: bootstrap.boe.c
const field_4601 = {
    // 854 obf: bootstrap.boe._daa
    field_465: {
        type: BufferHeap.field_6,
        field_20: -1
    },
    // 854 obf: bootstrap.boe.size
    size: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dac
    method_395: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dae
    method_396: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._daf
    method_397: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dag
    method_398: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dai
    method_399: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dal
    field_468: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dam
    field_469: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._daj
    field_466: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dak
    field_467: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbl
    field_482: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbm
    field_483: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbc
    field_477: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dao
    field_470: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dap
    field_471: {
        type: BufferHeap.field_4,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lff
    field_510: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbd
    field_478: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbe
    blendMode: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._cvg
    alphaMode: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbg
    field_479: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbi
    field_480: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dbj
    field_481: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfg
    field_511: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfi
    field_512: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfk
    field_513: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfm
    field_514: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfo
    field_515: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfp
    field_516: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfr
    field_517: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lfs
    field_518: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dcd
    field_492: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._dcb
    field_491: {
        type: BufferHeap.field_7,
        field_20: 0
    },
    // 854 obf: bootstrap.boe._lft
    field_519: {
        type: BufferHeap.field_7,
        field_20: 0
    }
};
// 854 obf: bootstrap.boe.a
let field_4602: number | undefined = undefined;

// 854 obf: bootstrap.boe
export class Material {
    // 854 obf: bootstrap.boe._lfv
    readonly field_509: { field_3: number; field_26: number };

    // 854 obf: bootstrap.boe.<init>
    constructor(arg0?: class_97, arg1?: ArrayBuffer) {
        if (field_4602 === undefined) {
            field_4602 = (BufferHeap.method_4 as ((arg0: typeof field_4601) => number) & typeof BufferHeap.method_4)(field_4601);
        }
        if (arg0 !== undefined) {
            this.field_509 = BufferHeap.method_2(field_4602) as { field_3: number; field_26: number };
            (
                BufferHeap.method_5 as ((arg0: typeof field_4601, arg1: { field_3: number; field_26: number }) => void) &
                    typeof BufferHeap.method_5
            )(field_4601, this.field_509);
            this.method_1(arg0);
        } else if (arg1 !== undefined) {
            this.field_509 = BufferHeap.method_2(arg1.byteLength) as { field_3: number; field_26: number };
            (
                BufferHeap.field_18!.set as ((arg0: typeof arg1, arg1_2: number) => void) &
                    ((array: ArrayLike<number>, offset?: number) => void)
            )(arg1, this.field_509.field_3);
        } else {
            throw new Error('1424 ');
        }
    }

    // 854 obf: bootstrap.boe.set
    set(
        arg0: {
            type: typeof BufferHeap.field_6 | typeof BufferHeap.field_7 | typeof BufferHeap.field_4;

            // 854 obf: bootstrap._cvx
            field_15?: Int32Array | Uint32Array | Float32Array;
            // 854 obf: bootstrap._cwj
            field_3?: number;
        },
        arg1: number
    ): void {
        arg0.field_15![this.field_509.field_3 + arg0.field_3!] = arg1;
    }

    // 854 obf: bootstrap.boe.get
    get(arg0: {
        type: typeof BufferHeap.field_6 | typeof BufferHeap.field_7 | typeof BufferHeap.field_4;

        // 854 obf: bootstrap._cvx
        field_15?: Int32Array | Uint32Array | Float32Array;
        // 854 obf: bootstrap._cwj
        field_3?: number;
    }): number {
        return arg0.field_15![this.field_509.field_3 + arg0.field_3!];
    }

    // 854 obf: bootstrap.boe._bg
    method_1(arg0: class_97): void {
        this.set(field_4601.field_465, arg0.getID());
        this.set(field_4601.size, arg0.getSize());
        this.set(field_4601.method_395, arg0.method_357() ? 1 : 0);
        this.set(field_4601.method_396, arg0.method_358() ? 1 : 0);
        this.set(field_4601.method_397, arg0.method_359() ? 1 : 0);
        this.set(field_4601.method_398, arg0.method_360() ? 1 : 0);
        this.set(field_4601.method_399, arg0.method_361() ? 1 : 0);
        this.set(field_4601.field_468, arg0.method_363() / 64);
        this.set(field_4601.field_469, arg0.method_364() / 64);
        this.set(field_4601.field_466, arg0.method_365() ? 1 : 0);
        this.set(field_4601.field_467, arg0.method_366() ? 1 : 0);
        this.set(field_4601.field_482, arg0.method_367() ? 1 : 0);
        this.set(field_4601.field_483, arg0.method_368() ? 1 : 0);
        this.set(field_4601.field_477, arg0.method_369() ? 1 : 0);
        this.set(field_4601.field_470, arg0.method_370());
        this.set(field_4601.field_471, arg0.method_371());
        this.set(field_4601.field_510, ((arg0.method_372() & 0xffffff) << 8) | ((arg0.method_372() >> 24) & 255));
        this.set(field_4601.field_513, ((arg0.method_373() & 0xffffff) << 8) | ((arg0.method_373() >> 24) & 255));
        this.set(field_4601.field_514, ((arg0.method_374() & 0xffffff) << 8) | ((arg0.method_374() >> 24) & 255));
        this.set(field_4601.field_515, ((arg0.method_375() & 0xffffff) << 8) | ((arg0.method_375() >> 24) & 255));
        this.set(field_4601.field_516, ((arg0.method_376() & 0xffffff) << 8) | ((arg0.method_376() >> 24) & 255));
        this.set(field_4601.field_478, arg0.method_377());
        this.set(field_4601.blendMode, arg0.method_378());
        this.set(field_4601.alphaMode, arg0.method_379());
        this.set(field_4601.field_479, arg0.method_380());
        this.set(field_4601.field_480, arg0.method_381());
        this.set(field_4601.field_481, arg0.method_382());
        this.set(field_4601.field_511, arg0.method_390() ? 0 : 1);
        this.set(field_4601.field_512, 0);
        this.set(field_4601.field_517, arg0.method_383() ? 1 : 0);
        this.set(field_4601.field_518, (ColourUtils.method_406(arg0.method_394()) << 8) | 255);
        this.set(field_4601.field_492, arg0.method_392());
        this.set(field_4601.field_491, arg0.method_391());
        this.set(field_4601.field_519, arg0.method_389() ? 1 : 0);
    }

    // 854 obf: bootstrap.boe._bcw
    serialize(): Uint32Array {
        return new Uint32Array(
            BufferHeap.field_15!.slice(this.field_509.field_3 * 4, this.field_509.field_3 * 4 + this.field_509.field_26)
        );
    }

    // 854 obf: bootstrap.boe._bfe
    getID(): number {
        return this.get(field_4601.field_465);
    }

    // 854 obf: bootstrap.boe.getSize
    getSize(): number {
        return this.get(field_4601.size);
    }

    // 854 obf: bootstrap.boe._dac
    method_395(): boolean {
        return this.get(field_4601.method_395) === 1;
    }

    // 854 obf: bootstrap.boe._dae
    method_396(): boolean {
        return this.get(field_4601.method_396) === 1;
    }

    // 854 obf: bootstrap.boe._daf
    method_397(): boolean {
        return this.get(field_4601.method_397) === 1;
    }

    // 854 obf: bootstrap.boe._dag
    method_398(): boolean {
        return this.get(field_4601.method_398) === 1;
    }

    // 854 obf: bootstrap.boe._dai
    method_399(): boolean {
        return this.get(field_4601.method_399) === 1;
    }

    // 854 obf: bootstrap.boe._dcs
    method_363(): number {
        return this.get(field_4601.field_468);
    }

    // 854 obf: bootstrap.boe._dcu
    method_364(): number {
        return this.get(field_4601.field_469);
    }

    // 854 obf: bootstrap.boe._lfw
    method_412(): boolean {
        return this.get(field_4601.field_466) === 1;
    }

    // 854 obf: bootstrap.boe._lfx
    method_413(): boolean {
        return this.get(field_4601.field_467) === 1;
    }

    // 854 obf: bootstrap.boe._lfz
    method_414(): boolean {
        return this.get(field_4601.field_482) === 1;
    }

    // 854 obf: bootstrap.boe._lgb
    method_415(): boolean {
        return this.get(field_4601.field_483) === 1;
    }

    // 854 obf: bootstrap.boe._lgc
    method_416(): boolean {
        return this.get(field_4601.field_477) === 1;
    }

    // 854 obf: bootstrap.boe._ddc
    method_370(): number {
        return this.get(field_4601.field_470);
    }

    // 854 obf: bootstrap.boe._ddd
    method_371(): number {
        return this.get(field_4601.field_471);
    }

    // 854 obf: bootstrap.boe._lge
    method_417(): number {
        return this.get(field_4601.field_510);
    }

    // 854 obf: bootstrap.boe._gal
    method_418(): number {
        return this.get(field_4601.field_513);
    }

    // 854 obf: bootstrap.boe._lgf
    method_419(): number {
        return this.get(field_4601.field_514);
    }

    // 854 obf: bootstrap.boe._lgh
    method_420(): number {
        return this.get(field_4601.field_515);
    }

    // 854 obf: bootstrap.boe._lgj
    method_421(): number {
        return this.get(field_4601.field_516);
    }

    // 854 obf: bootstrap.boe._ddl
    method_377(): number {
        return this.get(field_4601.field_478);
    }

    // 854 obf: bootstrap.boe._ddm
    method_378(): number {
        return this.get(field_4601.blendMode);
    }

    // 854 obf: bootstrap.boe._ddn
    method_379(): number {
        return this.get(field_4601.alphaMode);
    }

    // 854 obf: bootstrap.boe._ddp
    method_380(): number {
        return this.get(field_4601.field_479);
    }

    // 854 obf: bootstrap.boe._ddq
    method_381(): number {
        return this.get(field_4601.field_480);
    }

    // 854 obf: bootstrap.boe._ddr
    method_382(): number {
        return this.get(field_4601.field_481);
    }

    // 854 obf: bootstrap.boe._lgl
    method_405(): boolean {
        return this.get(field_4601.field_511) === 1;
    }

    // 854 obf: bootstrap.boe._lgn
    method_422(): boolean {
        return this.get(field_4601.field_512) === 1;
    }

    // 854 obf: bootstrap.boe._dbn
    method_400(): boolean {
        return this.get(field_4601.field_517) === 1;
    }

    // 854 obf: bootstrap.boe._lgo
    method_423(): number {
        return this.get(field_4601.field_518);
    }

    // 854 obf: bootstrap.boe._dek
    method_392(): number {
        return this.get(field_4601.field_492);
    }

    // 854 obf: bootstrap.boe._dej
    method_391(): number {
        return this.get(field_4601.field_491);
    }

    // 854 obf: bootstrap.boe._lgp
    method_424(): boolean {
        return this.get(field_4601.field_519) === 1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
