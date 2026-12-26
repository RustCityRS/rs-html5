import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_100 } from './class_100';
import { class_167 } from './class_167';
// 789 obf: bootstrap.bbp
export class class_8 extends class_100 {
    // 789 obf: bootstrap.bbp._ctn
    squareX: unknown;
    // 789 obf: bootstrap.bbp._ctp
    squareZ: unknown;
    // 789 obf: bootstrap.bbp._gaw
    requestedLod: unknown;
    // 789 obf: bootstrap.bbp._bnh
    waterPatches: unknown;
    // 789 obf: bootstrap.bbp._gay
    tileHeights: unknown;
    // 789 obf: bootstrap.bbp._gba
    tilesPerSquare: number;
    // 789 obf: bootstrap.bbp._gbc
    field_3571: unknown;

    // 789 obf: bootstrap.bbp.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 789 obf: bootstrap.bbp.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('623 ');
        }
        super(class_167.field_3094, AssetWorkerMessage.field_3094, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_3571 = null;
    }

    // 789 obf: bootstrap.bbp._dqi
    method_2677(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_3287: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_3288: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_3287: var1,
            field_3288: var2
        };
    }

    // 789 obf: bootstrap.bbp._gbd
    method_2898(arg0: unknown): void {
        this.field_3571 = arg0;
    }

    // 789 obf: bootstrap.bbp._dqd
    method_2674(): unknown {
        return this.field_3571;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
