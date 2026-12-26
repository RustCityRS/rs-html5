import type { class_108 } from '../../../../../unidentified/class_108';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_95 } from '../../../../../unidentified/class_95';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { class_62 } from '../../../../../unidentified/class_62';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1963' | 'method_2698' | 'method_2781' | 'method_2699'> = AssetJob2;
// 831 obf: bootstrap.bpq
export class BuildModelMain extends BuildModelMainBase {
    // 831 obf: bootstrap.bpq._dwg
    field_2934: {
        method_3790: () => number[];
        method_2612: () => unknown[];
        method_339: () => unknown;
        method_340: () => unknown;
        method_3791: () => unknown;
        method_2617: () => unknown[];
        method_1584: () => unknown[];
        method_2423: () => unknown[];
        method_2618: () => unknown;
    };
    // 831 obf: bootstrap.bpq._dwi
    field_2381: number;
    // 831 obf: bootstrap.bpq._dwj
    angle: number;
    // 831 obf: bootstrap.bpq._fvg
    field_3544: unknown;
    // 831 obf: bootstrap.bpq._jdm
    field_3071: { method_2612: () => unknown; method_339: () => unknown; method_340: () => unknown };
    // 831 obf: bootstrap.bpq._npp
    field_4093: unknown;
    // 831 obf: bootstrap.bpq._jdo
    modelData: ArrayBuffer[] | null;

    // 831 obf: bootstrap.bpq.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._xnl
            method_3790: () => number[];

            // 831 obf: bootstrap._ghr
            method_2612: () => unknown[];

            // 831 obf: bootstrap._bfs
            method_339: () => Uint32Array<ArrayBufferLike> | null;

            // 831 obf: bootstrap._bft
            method_340: () => Int32Array<ArrayBufferLike> | null;

            // 831 obf: bootstrap._xnm
            method_3791: () => boolean;

            // 831 obf: bootstrap._ulm
            method_2617: () => unknown[];

            // 831 obf: bootstrap._klf
            method_1584: () => unknown[];

            // 831 obf: bootstrap._kju
            method_2423: () => unknown[];

            // 831 obf: bootstrap._ulr
            method_2618: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_95,
        arg6: unknown
    );
    // 831 obf: bootstrap.bpq.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._xnl
            method_3790: () => number[];

            // 831 obf: bootstrap._ghr
            method_2612: () => unknown[];

            // 831 obf: bootstrap._bfs
            method_339: () => Uint32Array<ArrayBufferLike> | null;

            // 831 obf: bootstrap._bft
            method_340: () => Int32Array<ArrayBufferLike> | null;

            // 831 obf: bootstrap._xnm
            method_3791: () => boolean;

            // 831 obf: bootstrap._ulm
            method_2617: () => unknown[];

            // 831 obf: bootstrap._klf
            method_1584: () => unknown[];

            // 831 obf: bootstrap._kju
            method_2423: () => unknown[];

            // 831 obf: bootstrap._ulr
            method_2618: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap._ghr
            method_2612: () => unknown;

            // 831 obf: bootstrap._bfs
            method_339: () => unknown;

            // 831 obf: bootstrap._bft
            method_340: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('895 ');
        }
        super(class_62.field_2464, AssetWorkerMessage2.field_2464, arg0);
        this.field_2934 = arg1;
        this.field_2381 = arg2;
        this.angle = arg3;
        this.field_3544 = arg4;
        this.field_3071 = arg5;
        this.field_4093 = arg6;
        this.modelData = null;
    }

    // 831 obf: bootstrap.bpq._drz
    method_1963(
        arg0: {
            // 831 obf: bootstrap._uau
            method_834: (arg0: class_108, arg1: number, arg2: number) => boolean;

            // 831 obf: bootstrap.getFile
            getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_2934.method_3790();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_2381) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_2934.method_2612();
            let var5: number[] | undefined;
            if (this.field_3071 !== undefined) {
                var5 = this.field_3071.method_2612() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_834(Js5Archive.field_1063, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.field_1063, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 831 obf: bootstrap.bpq._dsb
    method_2698(arg0: {
        // 831 obf: bootstrap._gjx
        method_210: (arg0: number) => void;

        // 831 obf: bootstrap._gjz
        method_212: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_3071 !== undefined) {
            var1 = this.field_3071.method_339() as unknown[];
            var2 = this.field_3071.method_340() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_2934.method_339() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_2934.method_340() as unknown[];
        }
        arg0.method_210(this.field_4093 ? 1 : 0);
        arg0.method_210(this.field_2934.method_3791() || this.field_3544 ? 1 : 0);
        const var3 = this.field_2934.method_2617();
        if (var3 !== null) {
            arg0.method_210(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_212(var3[var4]);
            }
        } else {
            arg0.method_210(0);
        }
        if (var1 !== null) {
            arg0.method_210(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_212(var1[var5]);
            }
        } else {
            arg0.method_210(0);
        }
        const var6 = this.field_2934.method_1584();
        if (var6 !== null) {
            arg0.method_210(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_212(var6[var7]);
            }
        } else {
            arg0.method_210(0);
        }
        if (var2 !== null) {
            arg0.method_210(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_212(var2[var8]);
            }
        } else {
            arg0.method_210(0);
        }
        const var9 = this.field_2934.method_2423();
        if (var9 !== null) {
            arg0.method_210(1);
            if ((this.angle & 1) === 0) {
                arg0.method_212(var9[0]);
                arg0.method_212(var9[1]);
                arg0.method_212(var9[2]);
            } else {
                arg0.method_212(var9[2]);
                arg0.method_212(var9[1]);
                arg0.method_212(var9[0]);
            }
        } else {
            arg0.method_210(0);
        }
        arg0.method_212(this.field_2934.method_2618());
        arg0.method_210(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_214(this.modelData![var10].byteLength);
            arg0.pArrayBuffer(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 831 obf: bootstrap.bpq._dsc
    method_2781(arg0: {
        // 831 obf: bootstrap._jfk
        setPos: (arg0: number) => void;

        // 831 obf: bootstrap._gjx
        method_210: (arg0: number) => void;

        // 831 obf: bootstrap._gjz
        method_212: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_2698(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 831 obf: bootstrap.bpq._dse
    method_2699(arg0: Packet): { renderModel: ModelRT7; sourceModel: Model } {
        const var1 = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, arg0)
        } as {
            // 831 obf: bootstrap.bpq._oe
            renderModel: ModelRT7;
            // 831 obf: bootstrap.bpq._of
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
