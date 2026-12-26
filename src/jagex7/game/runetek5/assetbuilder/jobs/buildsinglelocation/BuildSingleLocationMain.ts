import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_111 } from '../../../../../unidentified/class_111';
import { class_65 } from '../../../../../unidentified/class_65';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 831 obf: bootstrap.rg
export class BuildSingleLocationMain extends class_65 {
    // 831 obf: bootstrap.rg._dwg
    field_2934: LocType;
    // 831 obf: bootstrap.rg._hxn
    field_3538: { method_2470: (arg0: unknown) => number; method_2471: (arg0: unknown) => number };
    // 831 obf: bootstrap.rg._hxp
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 831 obf: bootstrap.rg._dwj
    angle: unknown;
    // 831 obf: bootstrap.rg._ftu
    centreHeight: unknown;
    // 831 obf: bootstrap.rg._hxq
    contourHeights: unknown;
    // 831 obf: bootstrap.rg._hxs
    field_3539: unknown;

    // 831 obf: bootstrap.rg.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 831 obf: bootstrap._xnw
            method_2470: (arg0: number) => number;

            // 831 obf: bootstrap._xny
            method_2471: (arg0: number) => number;
        },
        arg3: {
            // 831 obf: bootstrap._bdo
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 831 obf: bootstrap.rg.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 831 obf: bootstrap._xnw
            method_2470: (arg0: unknown) => number;

            // 831 obf: bootstrap._xny
            method_2471: (arg0: unknown) => number;
        },
        arg3: {
            // 831 obf: bootstrap._bdo
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('244 ');
        }
        super(class_111.field_2439, AssetWorkerMessage.field_2439, arg0);
        this.field_2934 = arg1;
        this.field_3538 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_3539 = null;
    }

    // 831 obf: bootstrap.rg._drz
    method_1963(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2452: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_2453: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_3538.method_2470(this.angle) * MapConstants.field_912,
            locationLength: this.field_3538.method_2471(this.angle) * MapConstants.field_912,
            hillChangeMode: this.field_2934.method_3084(),
            hillChangeValue: this.field_2934.method_3085(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_2452: var3,
            field_2453: var1
        };
    }

    // 831 obf: bootstrap.rg._gem
    method_1972(arg0: unknown): void {
        this.field_3539 = arg0;
    }

    // 831 obf: bootstrap.rg._drv
    method_1995(): unknown {
        return this.field_3539;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
