import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 858 obf: bootstrap.xk
export class BuildSingleLocationMain extends AssetJob {
    // 858 obf: bootstrap.xk._dtt
    config: LocType;
    // 858 obf: bootstrap.xk._hvs
    field_1152: { getLocWidth: (arg0: unknown) => number; getLocLength: (arg0: unknown) => number };
    // 858 obf: bootstrap.xk._hvt
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 858 obf: bootstrap.xk._dtv
    angle: unknown;
    // 858 obf: bootstrap.xk._fqt
    centreHeight: unknown;
    // 858 obf: bootstrap.xk._hvv
    contourHeights: unknown;
    // 858 obf: bootstrap.xk._hvx
    field_1153: unknown;

    // 858 obf: bootstrap.xk.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 858 obf: bootstrap._xrr
            getLocWidth: (arg0: number) => number;

            // 858 obf: bootstrap._xrt
            getLocLength: (arg0: number) => number;
        },
        arg3: {
            // 858 obf: bootstrap._bdb
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 858 obf: bootstrap.xk.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 858 obf: bootstrap._xrr
            getLocWidth: (arg0: unknown) => number;

            // 858 obf: bootstrap._xrt
            getLocLength: (arg0: unknown) => number;
        },
        arg3: {
            // 858 obf: bootstrap._bdb
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1108 ');
        }
        super(AssetJobType.BUILD_SINGLE_LOCATION, AssetWorkerMessage.BUILD_SINGLE_LOCATION, arg0);
        this.config = arg1;
        this.field_1152 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_1153 = null;
    }

    // 858 obf: bootstrap.xk._dpv
    runFirst(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_608: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_609: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_1152.getLocWidth(this.angle) * MapConstants.FINE_PER_TILE,
            locationLength: this.field_1152.getLocLength(this.angle) * MapConstants.FINE_PER_TILE,
            hillChangeMode: this.config.getHillChangeMode(),
            hillChangeValue: this.config.getHillChangeValue(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_608: var3,
            field_609: var1
        };
    }

    // 858 obf: bootstrap.xk._gbk
    method_613(arg0: unknown): void {
        this.field_1153 = arg0;
    }

    // 858 obf: bootstrap.xk._dpq
    method_614(): unknown {
        return this.field_1153;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
