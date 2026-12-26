import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_82 } from '../../../../../unidentified/class_82';
import { class_40 } from '../../../../../unidentified/class_40';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 854 obf: bootstrap.td
export class BuildSingleLocationMain extends class_82 {
    // 854 obf: bootstrap.td._dtq
    field_1579: LocType;
    // 854 obf: bootstrap.td._hvy
    field_1642: { method_1555: (arg0: unknown) => number; method_1556: (arg0: unknown) => number };
    // 854 obf: bootstrap.td._hwa
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 854 obf: bootstrap.td._dtu
    angle: unknown;
    // 854 obf: bootstrap.td._frm
    centreHeight: unknown;
    // 854 obf: bootstrap.td._hwb
    contourHeights: unknown;
    // 854 obf: bootstrap.td._hwd
    field_1643: unknown;

    // 854 obf: bootstrap.td.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 854 obf: bootstrap._xsd
            method_1555: (arg0: number) => number;

            // 854 obf: bootstrap._xsf
            method_1556: (arg0: number) => number;
        },
        arg3: {
            // 854 obf: bootstrap._bcw
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 854 obf: bootstrap.td.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 854 obf: bootstrap._xsd
            method_1555: (arg0: unknown) => number;

            // 854 obf: bootstrap._xsf
            method_1556: (arg0: unknown) => number;
        },
        arg3: {
            // 854 obf: bootstrap._bcw
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1244 ');
        }
        super(class_40.field_1024, AssetWorkerMessage.field_1024, arg0);
        this.field_1579 = arg1;
        this.field_1642 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_1643 = null;
    }

    // 854 obf: bootstrap.td._dpx
    method_985(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_1038: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_1039: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_1642.method_1555(this.angle) * MapConstants.field_982,
            locationLength: this.field_1642.method_1556(this.angle) * MapConstants.field_982,
            hillChangeMode: this.field_1579.method_1581(),
            hillChangeValue: this.field_1579.method_1582(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_1038: var3,
            field_1039: var1
        };
    }

    // 854 obf: bootstrap.td._gce
    method_987(arg0: unknown): void {
        this.field_1643 = arg0;
    }

    // 854 obf: bootstrap.td._dpr
    method_988(): unknown {
        return this.field_1643;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
