import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_129 } from '../../../../../unidentified/class_129';
import { class_158 } from '../../../../../unidentified/class_158';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 780 obf: bootstrap.bbk
export class BuildSingleLocationMain extends class_129 {
    // 780 obf: bootstrap.bbk._dts
    field_2585: LocType;
    // 780 obf: bootstrap.bbk._hls
    field_3425: { method_1916: (arg0: unknown) => number; method_1917: (arg0: unknown) => number };
    // 780 obf: bootstrap.bbk._hlt
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 780 obf: bootstrap.bbk._dtv
    angle: unknown;
    // 780 obf: bootstrap.bbk._fne
    centreHeight: unknown;
    // 780 obf: bootstrap.bbk._hlv
    contourHeights: unknown;
    // 780 obf: bootstrap.bbk._hlx
    field_3426: unknown;

    // 780 obf: bootstrap.bbk.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 780 obf: bootstrap._vwx
            method_1916: (arg0: number) => number;

            // 780 obf: bootstrap._vwz
            method_1917: (arg0: number) => number;
        },
        arg3: {
            // 780 obf: bootstrap._bcy
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 780 obf: bootstrap.bbk.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 780 obf: bootstrap._vwx
            method_1916: (arg0: unknown) => number;

            // 780 obf: bootstrap._vwz
            method_1917: (arg0: unknown) => number;
        },
        arg3: {
            // 780 obf: bootstrap._bcy
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('859 ');
        }
        super(class_158.field_2200, AssetWorkerMessage.field_2200, arg0);
        this.field_2585 = arg1;
        this.field_3425 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_3426 = null;
    }

    // 780 obf: bootstrap.bbk._dpz
    method_1773(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2203: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_2204: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_3425.method_1916(this.angle) * MapConstants.field_937,
            locationLength: this.field_3425.method_1917(this.angle) * MapConstants.field_937,
            hillChangeMode: this.field_2585.method_1928(),
            hillChangeValue: this.field_2585.method_1929(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_2203: var3,
            field_2204: var1
        };
    }

    // 780 obf: bootstrap.bbk._fyc
    method_1782(arg0: unknown): void {
        this.field_3426 = arg0;
    }

    // 780 obf: bootstrap.bbk._dpu
    method_1792(): unknown {
        return this.field_3426;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
