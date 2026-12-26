import type { LocType } from '../../../config/loctype/LocType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { class_117 } from '../../../../../unidentified/class_117';
import { class_5 } from '../../../../../unidentified/class_5';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 855 obf: bootstrap.bev
export class BuildSingleLocationMain extends class_5 {
    // 855 obf: bootstrap.bev._dsz
    field_2094: LocType;
    // 855 obf: bootstrap.bev._hwf
    field_2095: { method_1802: (arg0: unknown) => number; method_1803: (arg0: unknown) => number };
    // 855 obf: bootstrap.bev._hwg
    locationModel: { serialize: (arg0: boolean, arg1: unknown[]) => unknown };
    // 855 obf: bootstrap.bev._dtb
    angle: unknown;
    // 855 obf: bootstrap.bev._frb
    centreHeight: unknown;
    // 855 obf: bootstrap.bev._hwh
    contourHeights: unknown;
    // 855 obf: bootstrap.bev._hwj
    field_2096: unknown;

    // 855 obf: bootstrap.bev.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 855 obf: bootstrap._xsm
            method_1802: (arg0: number) => number;

            // 855 obf: bootstrap._xso
            method_1803: (arg0: number) => number;
        },
        arg3: {
            // 855 obf: bootstrap._bcq
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    );
    // 855 obf: bootstrap.bev.<init>
    constructor(
        arg0: number,
        arg1: LocType,
        arg2: {
            // 855 obf: bootstrap._xsm
            method_1802: (arg0: unknown) => number;

            // 855 obf: bootstrap._xso
            method_1803: (arg0: unknown) => number;
        },
        arg3: {
            // 855 obf: bootstrap._bcq
            serialize: (arg0: boolean, arg1: unknown[]) => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1035 ');
        }
        super(class_117.field_2067, AssetWorkerMessage.field_2067, arg0);
        this.field_2094 = arg1;
        this.field_2095 = arg2;
        this.locationModel = arg3;
        this.angle = arg4;
        this.centreHeight = arg5;
        this.contourHeights = arg6;
        this.field_2096 = null;
    }

    // 855 obf: bootstrap.bev._dpb
    method_1804(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2092: {
            locationModel: unknown;
            angle: unknown;
            locationWidth: number;
            locationLength: number;
            hillChangeMode: unknown;
            hillChangeValue: unknown;
            centreHeight: unknown;
            contourHeights: unknown;
        };
        field_2093: unknown[];
    } {
        const var1 = new Array<unknown>(0);
        const var2 = this.locationModel.serialize(true, var1);
        const var3 = {
            locationModel: var2,
            angle: this.angle,
            locationWidth: this.field_2095.method_1802(this.angle) * MapConstants.field_1418,
            locationLength: this.field_2095.method_1803(this.angle) * MapConstants.field_1418,
            hillChangeMode: this.field_2094.method_1807(),
            hillChangeValue: this.field_2094.method_1808(),
            centreHeight: this.centreHeight,
            contourHeights: this.contourHeights
        };
        return {
            field_2092: var3,
            field_2093: var1
        };
    }

    // 855 obf: bootstrap.bev._gce
    method_1805(arg0: unknown): void {
        this.field_2096 = arg0;
    }

    // 855 obf: bootstrap.bev._dow
    method_1806(): unknown {
        return this.field_2096;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
