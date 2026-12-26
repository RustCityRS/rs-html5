import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_111 } from './class_111';
import { class_65 } from './class_65';
// 831 obf: bootstrap.ub
export class class_125 extends class_65 {
    // 831 obf: bootstrap.ub._cux
    squareX: unknown;
    // 831 obf: bootstrap.ub._cuy
    squareZ: unknown;
    // 831 obf: bootstrap.ub._geg
    requestedLod: unknown;
    // 831 obf: bootstrap.ub._bop
    waterPatches: unknown;
    // 831 obf: bootstrap.ub._gei
    tileHeights: unknown;
    // 831 obf: bootstrap.ub._gek
    tilesPerSquare: number;
    // 831 obf: bootstrap.ub._gel
    field_2469: unknown;

    // 831 obf: bootstrap.ub.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 831 obf: bootstrap.ub.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('191 ');
        }
        super(class_111.field_2438, AssetWorkerMessage.field_2438, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_2469 = null;
    }

    // 831 obf: bootstrap.ub._drz
    method_1963(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2452: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_2453: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_2452: var1,
            field_2453: var2
        };
    }

    // 831 obf: bootstrap.ub._gem
    method_1972(arg0: unknown): void {
        this.field_2469 = arg0;
    }

    // 831 obf: bootstrap.ub._drv
    method_1995(): unknown {
        return this.field_2469;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
