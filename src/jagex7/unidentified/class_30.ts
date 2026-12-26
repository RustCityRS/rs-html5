import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_82 } from './class_82';
import { class_40 } from './class_40';
// 854 obf: bootstrap.bks
export class class_30 extends class_82 {
    // 854 obf: bootstrap.bks._cut
    squareX: unknown;
    // 854 obf: bootstrap.bks._cuv
    squareZ: unknown;
    // 854 obf: bootstrap.bks._gby
    requestedLod: unknown;
    // 854 obf: bootstrap.bks._bnv
    waterPatches: unknown;
    // 854 obf: bootstrap.bks._gca
    tileHeights: unknown;
    // 854 obf: bootstrap.bks._gcc
    tilesPerSquare: number;
    // 854 obf: bootstrap.bks._gcd
    field_1853: unknown;

    // 854 obf: bootstrap.bks.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 854 obf: bootstrap.bks.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1191 ');
        }
        super(class_40.field_1023, AssetWorkerMessage.field_1023, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_1853 = null;
    }

    // 854 obf: bootstrap.bks._dpx
    method_985(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_1038: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_1039: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_1038: var1,
            field_1039: var2
        };
    }

    // 854 obf: bootstrap.bks._gce
    method_987(arg0: unknown): void {
        this.field_1853 = arg0;
    }

    // 854 obf: bootstrap.bks._dpr
    method_988(): unknown {
        return this.field_1853;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
