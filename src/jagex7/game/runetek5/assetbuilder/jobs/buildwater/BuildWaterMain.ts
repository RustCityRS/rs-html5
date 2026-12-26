import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 858 obf: bootstrap.bjx
export class BuildWaterMain extends AssetJob {
    // 858 obf: bootstrap.bjx._cvc
    squareX: unknown;
    // 858 obf: bootstrap.bjx._cvd
    squareZ: unknown;
    // 858 obf: bootstrap.bjx._gbe
    requestedLod: unknown;
    // 858 obf: bootstrap.bjx._boh
    waterPatches: unknown;
    // 858 obf: bootstrap.bjx._gbf
    tileHeights: unknown;
    // 858 obf: bootstrap.bjx._gbg
    tilesPerSquare: number;
    // 858 obf: bootstrap.bjx._gbi
    field_1341: unknown;

    // 858 obf: bootstrap.bjx.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 858 obf: bootstrap.bjx.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1055 ');
        }
        super(AssetJobType.BUILD_WATER, AssetWorkerMessage.BUILD_WATER, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_1341 = null;
    }

    // 858 obf: bootstrap.bjx._dpv
    runFirst(
        arg0?: unknown,
        arg1?: unknown
    ): { field_608: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number }; field_609: unknown[] } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_608: var1,
            field_609: var2
        };
    }

    // 858 obf: bootstrap.bjx._gbk
    method_613(arg0: unknown): void {
        this.field_1341 = arg0;
    }

    // 858 obf: bootstrap.bjx._dpq
    method_614(): unknown {
        return this.field_1341;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
