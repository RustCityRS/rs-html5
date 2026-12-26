import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_115 } from '../../../../../unidentified/class_115';
import { class_37 } from '../../../../../unidentified/class_37';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 822 obf: bootstrap.bqv
export class BuildSingleLocationMain extends class_115 {
    // 822 obf: bootstrap.bqv._dwb
    field_1870: LocType;
    // 822 obf: bootstrap.bqv._hrm
    field_2044: { method_1970: (arg0: unknown) => number; method_1971: (arg0: unknown) => number };
    // 822 obf: bootstrap.bqv._hrn
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 822 obf: bootstrap.bqv._dwf
    angle: unknown;
    // 822 obf: bootstrap.bqv._fte
    centreHeight: unknown;
    // 822 obf: bootstrap.bqv._hrp
    contourHeights: unknown;
    // 822 obf: bootstrap.bqv._hrr
    field_2045: unknown;

    // 822 obf: bootstrap.bqv.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 822 obf: bootstrap._xdp
            method_1970: (arg0: number) => number;

            // 822 obf: bootstrap._xdr
            method_1971: (arg0: number) => number;
        },
        arg3: {
            // 822 obf: bootstrap._bdd
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 822 obf: bootstrap.bqv.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 822 obf: bootstrap._xdp
            method_1970: (arg0: unknown) => number;

            // 822 obf: bootstrap._xdr
            method_1971: (arg0: unknown) => number;
        },
        arg3: {
            // 822 obf: bootstrap._bdd
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('981 ');
        }
        super(class_37.field_1865, AssetWorkerMessage.field_1865, arg0);
        this.field_1870 = arg1;
        this.field_2044 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_2045 = null;
    }

    // 822 obf: bootstrap.bqv._dry
    method_1989(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2042: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_2043: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_2044.method_1970(this.angle) * MapConstants.field_1133,
            locationLength: this.field_2044.method_1971(this.angle) * MapConstants.field_1133,
            hillChangeMode: this.field_1870.method_1992(),
            hillChangeValue: this.field_1870.method_1993(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_2042: var3,
            field_2043: var1
        };
    }

    // 822 obf: bootstrap.bqv._gdn
    method_1990(arg0: unknown): void {
        this.field_2045 = arg0;
    }

    // 822 obf: bootstrap.bqv._drt
    method_1991(): unknown {
        return this.field_2045;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
