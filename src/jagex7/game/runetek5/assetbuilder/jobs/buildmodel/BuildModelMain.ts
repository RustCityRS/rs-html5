import type { class_25 } from '../../../../../unidentified/class_25';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_66 } from '../../../../../unidentified/class_66';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { class_67 } from '../../../../../unidentified/class_67';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_2677' | 'method_2678' | 'method_2679' | 'method_2680'> = AssetJob2;
// 789 obf: bootstrap.bid
export class BuildModelMain extends BuildModelMainBase {
    // 789 obf: bootstrap.bid._dui
    field_2010: {
        method_2691: () => number[];
        method_2286: () => unknown[];
        method_1589: () => unknown;
        method_1590: () => unknown;
        method_2692: () => unknown;
        method_2693: () => unknown[];
        method_1592: () => unknown[];
        method_1897: () => unknown[];
        method_2694: () => unknown;
    };
    // 789 obf: bootstrap.bid._duk
    field_2011: number;
    // 789 obf: bootstrap.bid._dum
    angle: number;
    // 789 obf: bootstrap.bid._fqz
    field_3115: unknown;
    // 789 obf: bootstrap.bid._ism
    field_3116: { method_2286: () => unknown; method_1589: () => unknown; method_1590: () => unknown };
    // 789 obf: bootstrap.bid._nca
    field_3113: unknown;
    // 789 obf: bootstrap.bid._iso
    modelData: ArrayBuffer[] | null;

    // 789 obf: bootstrap.bid.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._wli
            method_2691: () => number[];

            // 789 obf: bootstrap._gea
            method_2286: () => unknown[];

            // 789 obf: bootstrap._beh
            method_1589: () => Uint32Array<ArrayBufferLike> | null;

            // 789 obf: bootstrap._bej
            method_1590: () => Int32Array<ArrayBufferLike> | null;

            // 789 obf: bootstrap._wlk
            method_2692: () => boolean;

            // 789 obf: bootstrap._tmk
            method_2693: () => unknown[];

            // 789 obf: bootstrap._kap
            method_1592: () => unknown[];

            // 789 obf: bootstrap._jzd
            method_1897: () => unknown[];

            // 789 obf: bootstrap._tmo
            method_2694: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_66,
        arg6: unknown
    );
    // 789 obf: bootstrap.bid.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._wli
            method_2691: () => number[];

            // 789 obf: bootstrap._gea
            method_2286: () => unknown[];

            // 789 obf: bootstrap._beh
            method_1589: () => Uint32Array<ArrayBufferLike> | null;

            // 789 obf: bootstrap._bej
            method_1590: () => Int32Array<ArrayBufferLike> | null;

            // 789 obf: bootstrap._wlk
            method_2692: () => boolean;

            // 789 obf: bootstrap._tmk
            method_2693: () => unknown[];

            // 789 obf: bootstrap._kap
            method_1592: () => unknown[];

            // 789 obf: bootstrap._jzd
            method_1897: () => unknown[];

            // 789 obf: bootstrap._tmo
            method_2694: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap._gea
            method_2286: () => unknown;

            // 789 obf: bootstrap._beh
            method_1589: () => unknown;

            // 789 obf: bootstrap._bej
            method_1590: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1312 ');
        }
        super(class_67.field_3088, AssetWorkerMessage2.field_3088, arg0);
        this.field_2010 = arg1;
        this.field_2011 = arg2;
        this.angle = arg3;
        this.field_3115 = arg4;
        this.field_3116 = arg5;
        this.field_3113 = arg6;
        this.modelData = null;
    }

    // 789 obf: bootstrap.bid._dqi
    method_2677(
        arg0: {
            // 789 obf: bootstrap._tck
            method_858: (arg0: class_25, arg1: number, arg2: number) => boolean;

            // 789 obf: bootstrap.getFile
            getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_2010.method_2691();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_2011) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_2010.method_2286();
            let var5: number[] | undefined;
            if (this.field_3116 !== undefined) {
                var5 = this.field_3116.method_2286() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_858(Js5Archive.field_277, var5[var7], 0);
                    if (var8 === undefined) {
                        return undefined;
                    }
                    if (var8 === false) {
                        var6 = false;
                    }
                }
            }
            if (!var6) {
                return null;
            }
            this.modelData = new Array<ArrayBuffer>();
            for (let var9 = 0; var9 < var5.length; var9++) {
                if (var5[var9] !== -1) {
                    const var10 = arg0.getFile(Js5Archive.field_277, var5[var9], 0, Js5FetchPriority.COPY);
                    if (var10 !== null) {
                        this.modelData.push(var10.getData());
                    }
                }
            }
            if (this.modelData.length < 1) {
                return undefined;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bid._dqk
    method_2678(arg0: {
        // 789 obf: bootstrap._gfd
        method_187: (arg0: number) => void;

        // 789 obf: bootstrap._gfe
        method_186: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap._ivi
        method_289: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_3116 !== undefined) {
            var1 = this.field_3116.method_1589() as unknown[];
            var2 = this.field_3116.method_1590() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_2010.method_1589() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_2010.method_1590() as unknown[];
        }
        arg0.method_187(this.field_3113 ? 1 : 0);
        arg0.method_187(this.field_2010.method_2692() || this.field_3115 ? 1 : 0);
        const var3 = this.field_2010.method_2693();
        if (var3 !== null) {
            arg0.method_187(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_186(var3[var4]);
            }
        } else {
            arg0.method_187(0);
        }
        if (var1 !== null) {
            arg0.method_187(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_186(var1[var5]);
            }
        } else {
            arg0.method_187(0);
        }
        const var6 = this.field_2010.method_1592();
        if (var6 !== null) {
            arg0.method_187(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_186(var6[var7]);
            }
        } else {
            arg0.method_187(0);
        }
        if (var2 !== null) {
            arg0.method_187(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_186(var2[var8]);
            }
        } else {
            arg0.method_187(0);
        }
        const var9 = this.field_2010.method_1897();
        if (var9 !== null) {
            arg0.method_187(1);
            if ((this.angle & 1) === 0) {
                arg0.method_186(var9[0]);
                arg0.method_186(var9[1]);
                arg0.method_186(var9[2]);
            } else {
                arg0.method_186(var9[2]);
                arg0.method_186(var9[1]);
                arg0.method_186(var9[0]);
            }
        } else {
            arg0.method_187(0);
        }
        arg0.method_186(this.field_2010.method_2694());
        arg0.method_187(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_196(this.modelData![var10].byteLength);
            arg0.method_289(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 789 obf: bootstrap.bid._dql
    method_2679(arg0: {
        // 789 obf: bootstrap._iun
        setPos: (arg0: number) => void;

        // 789 obf: bootstrap._gfd
        method_187: (arg0: number) => void;

        // 789 obf: bootstrap._gfe
        method_186: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap._ivi
        method_289: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_2678(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 789 obf: bootstrap.bid._dqn
    method_2680(arg0: Packet): { renderModel: ModelRT7; sourceModel: Model } {
        const var1 = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, arg0)
        } as {
            // 789 obf: bootstrap.bid._nj
            renderModel: ModelRT7;
            // 789 obf: bootstrap.bid._no
            sourceModel: Model;
        };
        const var2 = arg0.g1() === 1;
        if (var2) {
            var1.sourceModel = new Model(undefined, undefined, undefined, arg0);
        }
        return var1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
