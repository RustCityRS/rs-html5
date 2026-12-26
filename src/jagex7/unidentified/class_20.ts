import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_146 } from './class_146';
import { class_54 } from './class_54';
// 783 obf: bootstrap.bfu
export class class_20 extends class_54 {
    // 783 obf: bootstrap.bfu._cst
    squareX: unknown;
    // 783 obf: bootstrap.bfu._csu
    squareZ: unknown;
    // 783 obf: bootstrap.bfu._fxr
    requestedLod: unknown;
    // 783 obf: bootstrap.bfu._bnh
    waterPatches: unknown;
    // 783 obf: bootstrap.bfu._fxt
    tileHeights: unknown;
    // 783 obf: bootstrap.bfu._fxv
    tilesPerSquare: number;
    // 783 obf: bootstrap.bfu._fxw
    field_3106: unknown;

    // 783 obf: bootstrap.bfu.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 783 obf: bootstrap.bfu.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1085 ');
        }
        super(class_146.field_1737, AssetWorkerMessage.field_1737, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_3106 = null;
    }

    // 783 obf: bootstrap.bfu._dpg
    method_1785(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_1764: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_1765: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_1764: var1,
            field_1765: var2
        };
    }

    // 783 obf: bootstrap.bfu._fxx
    method_1786(arg0: unknown): void {
        this.field_3106 = arg0;
    }

    // 783 obf: bootstrap.bfu._dpa
    method_1787(): unknown {
        return this.field_3106;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
