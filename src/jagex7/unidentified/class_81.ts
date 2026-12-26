import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_115 } from './class_115';
import { class_37 } from './class_37';
// 822 obf: bootstrap.byk
export class class_81 extends class_115 {
    // 822 obf: bootstrap.byk._cuk
    squareX: unknown;
    // 822 obf: bootstrap.byk._cul
    squareZ: unknown;
    // 822 obf: bootstrap.byk._gdi
    requestedLod: unknown;
    // 822 obf: bootstrap.byk._bnn
    waterPatches: unknown;
    // 822 obf: bootstrap.byk._gdj
    tileHeights: unknown;
    // 822 obf: bootstrap.byk._gdk
    tilesPerSquare: number;
    // 822 obf: bootstrap.byk._gdl
    field_3962: unknown;

    // 822 obf: bootstrap.byk.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 822 obf: bootstrap.byk.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('928 ');
        }
        super(class_37.field_1868, AssetWorkerMessage.field_1868, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_3962 = null;
    }

    // 822 obf: bootstrap.byk._dry
    method_1989(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2042: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_2043: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_2042: var1,
            field_2043: var2
        };
    }

    // 822 obf: bootstrap.byk._gdn
    method_1990(arg0: unknown): void {
        this.field_3962 = arg0;
    }

    // 822 obf: bootstrap.byk._drt
    method_1991(): unknown {
        return this.field_3962;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
