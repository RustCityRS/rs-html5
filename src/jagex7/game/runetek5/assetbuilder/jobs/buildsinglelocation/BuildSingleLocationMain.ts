import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_146 } from '../../../../../unidentified/class_146';
import { class_54 } from '../../../../../unidentified/class_54';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 783 obf: bootstrap.bie
export class BuildSingleLocationMain extends class_54 {
    // 783 obf: bootstrap.bie._dta
    field_2307: LocType;
    // 783 obf: bootstrap.bie._hlh
    field_2559: { method_1965: (arg0: unknown) => number; method_1966: (arg0: unknown) => number };
    // 783 obf: bootstrap.bie._hli
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 783 obf: bootstrap.bie._dtc
    angle: unknown;
    // 783 obf: bootstrap.bie._fnb
    centreHeight: unknown;
    // 783 obf: bootstrap.bie._hlj
    contourHeights: unknown;
    // 783 obf: bootstrap.bie._hlk
    field_2560: unknown;

    // 783 obf: bootstrap.bie.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 783 obf: bootstrap._vxu
            method_1965: (arg0: number) => number;

            // 783 obf: bootstrap._vxw
            method_1966: (arg0: number) => number;
        },
        arg3: {
            // 783 obf: bootstrap._bcp
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 783 obf: bootstrap.bie.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 783 obf: bootstrap._vxu
            method_1965: (arg0: unknown) => number;

            // 783 obf: bootstrap._vxw
            method_1966: (arg0: unknown) => number;
        },
        arg3: {
            // 783 obf: bootstrap._bcp
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1135 ');
        }
        super(class_146.field_1734, AssetWorkerMessage.field_1734, arg0);
        this.field_2307 = arg1;
        this.field_2559 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_2560 = null;
    }

    // 783 obf: bootstrap.bie._dpg
    method_1785(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_1764: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_1765: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_2559.method_1965(this.angle) * MapConstants.field_1586,
            locationLength: this.field_2559.method_1966(this.angle) * MapConstants.field_1586,
            hillChangeMode: this.field_2307.method_2084(),
            hillChangeValue: this.field_2307.method_2085(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_1764: var3,
            field_1765: var1
        };
    }

    // 783 obf: bootstrap.bie._fxx
    method_1786(arg0: unknown): void {
        this.field_2560 = arg0;
    }

    // 783 obf: bootstrap.bie._dpa
    method_1787(): unknown {
        return this.field_2560;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
