import type { class_139 } from '../../../../../unidentified/class_139';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_62 } from '../../../../../unidentified/class_62';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { class_100 } from '../../../../../unidentified/class_100';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1773' | 'method_1866' | 'method_1867' | 'method_1868'> = AssetJob2;
// 780 obf: bootstrap.btg
export class BuildModelMain extends BuildModelMainBase {
    // 780 obf: bootstrap.btg._dts
    field_2585: {
        method_1914: () => number[];
        method_1490: () => unknown[];
        method_1491: () => unknown;
        method_1492: () => unknown;
        method_1915: () => unknown;
        method_1844: () => unknown[];
        method_1845: () => unknown[];
        method_1846: () => unknown[];
        method_1847: () => unknown;
    };
    // 780 obf: bootstrap.btg._dtu
    field_1498: number;
    // 780 obf: bootstrap.btg._dtv
    angle: number;
    // 780 obf: bootstrap.btg._fop
    field_2586: unknown;
    // 780 obf: bootstrap.btg._iql
    field_2334: { method_1490: () => unknown; method_1491: () => unknown; method_1492: () => unknown };
    // 780 obf: bootstrap.btg._mux
    field_2583: unknown;
    // 780 obf: bootstrap.btg._iqm
    modelData: ArrayBuffer[] | null;

    // 780 obf: bootstrap.btg.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._vwl
            method_1914: () => number[];

            // 780 obf: bootstrap._gaq
            method_1490: () => unknown[];

            // 780 obf: bootstrap._bev
            method_1491: () => Uint32Array<ArrayBufferLike> | null;

            // 780 obf: bootstrap._bex
            method_1492: () => Int32Array<ArrayBufferLike> | null;

            // 780 obf: bootstrap._vwm
            method_1915: () => boolean;

            // 780 obf: bootstrap._tar
            method_1844: () => unknown[];

            // 780 obf: bootstrap._jxk
            method_1845: () => unknown[];

            // 780 obf: bootstrap._jwc
            method_1846: () => unknown[];

            // 780 obf: bootstrap._tau
            method_1847: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_62,
        arg6: unknown
    );
    // 780 obf: bootstrap.btg.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._vwl
            method_1914: () => number[];

            // 780 obf: bootstrap._gaq
            method_1490: () => unknown[];

            // 780 obf: bootstrap._bev
            method_1491: () => Uint32Array<ArrayBufferLike> | null;

            // 780 obf: bootstrap._bex
            method_1492: () => Int32Array<ArrayBufferLike> | null;

            // 780 obf: bootstrap._vwm
            method_1915: () => boolean;

            // 780 obf: bootstrap._tar
            method_1844: () => unknown[];

            // 780 obf: bootstrap._jxk
            method_1845: () => unknown[];

            // 780 obf: bootstrap._jwc
            method_1846: () => unknown[];

            // 780 obf: bootstrap._tau
            method_1847: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap._gaq
            method_1490: () => unknown;

            // 780 obf: bootstrap._bev
            method_1491: () => unknown;

            // 780 obf: bootstrap._bex
            method_1492: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1486 ');
        }
        super(class_100.field_2288, AssetWorkerMessage2.field_2288, arg0);
        this.field_2585 = arg1;
        this.field_1498 = arg2;
        this.angle = arg3;
        this.field_2586 = arg4;
        this.field_2334 = arg5;
        this.field_2583 = arg6;
        this.modelData = null;
    }

    // 780 obf: bootstrap.btg._dpz
    method_1773(
        arg0: {
            // 780 obf: bootstrap._srg
            method_539: (arg0: class_139, arg1: number, arg2: number) => boolean;

            // 780 obf: bootstrap.getFile
            getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_2585.method_1914();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_1498) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_2585.method_1490();
            let var5: number[] | undefined;
            if (this.field_2334 !== undefined) {
                var5 = this.field_2334.method_1490() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_539(Js5Archive.field_876, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.field_876, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 780 obf: bootstrap.btg._dqb
    method_1866(arg0: {
        // 780 obf: bootstrap._gcd
        method_286: (arg0: number) => void;

        // 780 obf: bootstrap._gcf
        method_288: (arg0: unknown) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap._itf
        method_299: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_2334 !== undefined) {
            var1 = this.field_2334.method_1491() as unknown[];
            var2 = this.field_2334.method_1492() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_2585.method_1491() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_2585.method_1492() as unknown[];
        }
        arg0.method_286(this.field_2583 ? 1 : 0);
        arg0.method_286(this.field_2585.method_1915() || this.field_2586 ? 1 : 0);
        const var3 = this.field_2585.method_1844();
        if (var3 !== null) {
            arg0.method_286(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_288(var3[var4]);
            }
        } else {
            arg0.method_286(0);
        }
        if (var1 !== null) {
            arg0.method_286(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_288(var1[var5]);
            }
        } else {
            arg0.method_286(0);
        }
        const var6 = this.field_2585.method_1845();
        if (var6 !== null) {
            arg0.method_286(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_288(var6[var7]);
            }
        } else {
            arg0.method_286(0);
        }
        if (var2 !== null) {
            arg0.method_286(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_288(var2[var8]);
            }
        } else {
            arg0.method_286(0);
        }
        const var9 = this.field_2585.method_1846();
        if (var9 !== null) {
            arg0.method_286(1);
            if ((this.angle & 1) === 0) {
                arg0.method_288(var9[0]);
                arg0.method_288(var9[1]);
                arg0.method_288(var9[2]);
            } else {
                arg0.method_288(var9[2]);
                arg0.method_288(var9[1]);
                arg0.method_288(var9[0]);
            }
        } else {
            arg0.method_286(0);
        }
        arg0.method_288(this.field_2585.method_1847());
        arg0.method_286(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_290(this.modelData![var10].byteLength);
            arg0.method_299(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 780 obf: bootstrap.btg._dqd
    method_1867(arg0: {
        // 780 obf: bootstrap._isi
        setPos: (arg0: number) => void;

        // 780 obf: bootstrap._gcd
        method_286: (arg0: number) => void;

        // 780 obf: bootstrap._gcf
        method_288: (arg0: unknown) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap._itf
        method_299: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_1866(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 780 obf: bootstrap.btg._dqf
    method_1868(arg0: Packet): { renderModel: ModelRT7; sourceModel: Model } {
        const var1 = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, arg0)
        } as {
            // 780 obf: bootstrap.btg._mz
            renderModel: ModelRT7;
            // 780 obf: bootstrap.btg._nc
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
