import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_100 } from '../../../../../unidentified/class_100';
import { class_167 } from '../../../../../unidentified/class_167';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 789 obf: bootstrap.cbj
export class BuildSingleLocationMain extends class_100 {
    // 789 obf: bootstrap.cbj._dui
    field_2010: LocType;
    // 789 obf: bootstrap.cbj._hnv
    field_3568: { method_1940: (arg0: unknown) => number; method_1941: (arg0: unknown) => number };
    // 789 obf: bootstrap.cbj._hnx
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 789 obf: bootstrap.cbj._dum
    angle: unknown;
    // 789 obf: bootstrap.cbj._fpt
    centreHeight: unknown;
    // 789 obf: bootstrap.cbj._hny
    contourHeights: unknown;
    // 789 obf: bootstrap.cbj._hnz
    field_3569: unknown;

    // 789 obf: bootstrap.cbj.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 789 obf: bootstrap._wlw
            method_1940: (arg0: number) => number;

            // 789 obf: bootstrap._wlx
            method_1941: (arg0: number) => number;
        },
        arg3: {
            // 789 obf: bootstrap._bch
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 789 obf: bootstrap.cbj.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 789 obf: bootstrap._wlw
            method_1940: (arg0: unknown) => number;

            // 789 obf: bootstrap._wlx
            method_1941: (arg0: unknown) => number;
        },
        arg3: {
            // 789 obf: bootstrap._bch
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('673 ');
        }
        super(class_167.field_3095, AssetWorkerMessage.field_3095, arg0);
        this.field_2010 = arg1;
        this.field_3568 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_3569 = null;
    }

    // 789 obf: bootstrap.cbj._dqi
    method_2677(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_3287: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_3288: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_3568.method_1940(this.angle) * MapConstants.field_101,
            locationLength: this.field_3568.method_1941(this.angle) * MapConstants.field_101,
            hillChangeMode: this.field_2010.method_2701(),
            hillChangeValue: this.field_2010.method_2702(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_3287: var3,
            field_3288: var1
        };
    }

    // 789 obf: bootstrap.cbj._gbd
    method_2898(arg0: unknown): void {
        this.field_3569 = arg0;
    }

    // 789 obf: bootstrap.cbj._dqd
    method_2674(): unknown {
        return this.field_3569;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
