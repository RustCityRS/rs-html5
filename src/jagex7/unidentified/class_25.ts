import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_129 } from './class_129';
import { class_158 } from './class_158';
// 780 obf: bootstrap.bfq
export class class_25 extends class_129 {
    // 780 obf: bootstrap.bfq._csz
    squareX: unknown;
    // 780 obf: bootstrap.bfq._ctb
    squareZ: unknown;
    // 780 obf: bootstrap.bfq._fxw
    requestedLod: unknown;
    // 780 obf: bootstrap.bfq._bns
    waterPatches: unknown;
    // 780 obf: bootstrap.bfq._fxx
    tileHeights: unknown;
    // 780 obf: bootstrap.bfq._fxy
    tilesPerSquare: number;
    // 780 obf: bootstrap.bfq._fya
    field_3725: unknown;

    // 780 obf: bootstrap.bfq.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 780 obf: bootstrap.bfq.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('809 ');
        }
        super(class_158.field_2199, AssetWorkerMessage.field_2199, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_3725 = null;
    }

    // 780 obf: bootstrap.bfq._dpz
    method_1773(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2203: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_2204: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_2203: var1,
            field_2204: var2
        };
    }

    // 780 obf: bootstrap.bfq._fyc
    method_1782(arg0: unknown): void {
        this.field_3725 = arg0;
    }

    // 780 obf: bootstrap.bfq._dpu
    method_1792(): unknown {
        return this.field_3725;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
