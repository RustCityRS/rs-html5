import type { class_86 } from '../../../../../unidentified/class_86';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_23 } from '../../../../../unidentified/class_23';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { class_139 } from '../../../../../unidentified/class_139';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1989' | 'method_2048' | 'method_2049' | 'method_2050'> = AssetJob2;
// 822 obf: bootstrap.vt
export class BuildModelMain extends BuildModelMainBase {
    // 822 obf: bootstrap.vt._dwb
    field_1870: {
        method_3480: () => number[];
        method_2010: () => unknown[];
        method_1833: () => unknown;
        method_1109: () => unknown;
        method_3481: () => unknown;
        method_2409: () => unknown[];
        method_1108: () => unknown[];
        method_2410: () => unknown[];
        method_2411: () => unknown;
    };
    // 822 obf: bootstrap.vt._dwd
    field_1871: number;
    // 822 obf: bootstrap.vt._dwf
    angle: number;
    // 822 obf: bootstrap.vt._fug
    field_2049: unknown;
    // 822 obf: bootstrap.vt._ixp
    field_2929: { method_2010: () => unknown; method_1833: () => unknown; method_1109: () => unknown };
    // 822 obf: bootstrap.vt._njm
    field_3561: unknown;
    // 822 obf: bootstrap.vt._ixq
    modelData: ArrayBuffer[] | null;

    // 822 obf: bootstrap.vt.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._xdd
            method_3480: () => number[];

            // 822 obf: bootstrap._ggq
            method_2010: () => unknown[];

            // 822 obf: bootstrap._bfa
            method_1833: () => Uint32Array<ArrayBufferLike> | null;

            // 822 obf: bootstrap._bfc
            method_1109: () => Int32Array<ArrayBufferLike> | null;

            // 822 obf: bootstrap._xdf
            method_3481: () => boolean;

            // 822 obf: bootstrap._ube
            method_2409: () => unknown[];

            // 822 obf: bootstrap._kfe
            method_1108: () => unknown[];

            // 822 obf: bootstrap._kds
            method_2410: () => unknown[];

            // 822 obf: bootstrap._ubj
            method_2411: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_23,
        arg6: unknown
    );
    // 822 obf: bootstrap.vt.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._xdd
            method_3480: () => number[];

            // 822 obf: bootstrap._ggq
            method_2010: () => unknown[];

            // 822 obf: bootstrap._bfa
            method_1833: () => Uint32Array<ArrayBufferLike> | null;

            // 822 obf: bootstrap._bfc
            method_1109: () => Int32Array<ArrayBufferLike> | null;

            // 822 obf: bootstrap._xdf
            method_3481: () => boolean;

            // 822 obf: bootstrap._ube
            method_2409: () => unknown[];

            // 822 obf: bootstrap._kfe
            method_1108: () => unknown[];

            // 822 obf: bootstrap._kds
            method_2410: () => unknown[];

            // 822 obf: bootstrap._ubj
            method_2411: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap._ggq
            method_2010: () => unknown;

            // 822 obf: bootstrap._bfa
            method_1833: () => unknown;

            // 822 obf: bootstrap._bfc
            method_1109: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1632 ');
        }
        super(class_139.field_1864, AssetWorkerMessage2.field_1864, arg0);
        this.field_1870 = arg1;
        this.field_1871 = arg2;
        this.angle = arg3;
        this.field_2049 = arg4;
        this.field_2929 = arg5;
        this.field_3561 = arg6;
        this.modelData = null;
    }

    // 822 obf: bootstrap.vt._dry
    method_1989(
        arg0: {
            // 822 obf: bootstrap._tqo
            method_581: (arg0: class_86, arg1: number, arg2: number) => boolean;

            // 822 obf: bootstrap.getFile
            getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_1870.method_3480();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_1871) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_1870.method_2010();
            let var5: number[] | undefined;
            if (this.field_2929 !== undefined) {
                var5 = this.field_2929.method_2010() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_581(Js5Archive.field_568, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.field_568, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 822 obf: bootstrap.vt._drz
    method_2048(arg0: {
        // 822 obf: bootstrap._giw
        method_119: (arg0: number) => void;

        // 822 obf: bootstrap._giy
        method_118: (arg0: unknown) => void;

        // 822 obf: bootstrap._izy
        method_120: (arg0: number) => void;

        // 822 obf: bootstrap._jaj
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_2929 !== undefined) {
            var1 = this.field_2929.method_1833() as unknown[];
            var2 = this.field_2929.method_1109() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_1870.method_1833() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_1870.method_1109() as unknown[];
        }
        arg0.method_119(this.field_3561 ? 1 : 0);
        arg0.method_119(this.field_1870.method_3481() || this.field_2049 ? 1 : 0);
        const var3 = this.field_1870.method_2409();
        if (var3 !== null) {
            arg0.method_119(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_118(var3[var4]);
            }
        } else {
            arg0.method_119(0);
        }
        if (var1 !== null) {
            arg0.method_119(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_118(var1[var5]);
            }
        } else {
            arg0.method_119(0);
        }
        const var6 = this.field_1870.method_1108();
        if (var6 !== null) {
            arg0.method_119(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_118(var6[var7]);
            }
        } else {
            arg0.method_119(0);
        }
        if (var2 !== null) {
            arg0.method_119(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_118(var2[var8]);
            }
        } else {
            arg0.method_119(0);
        }
        const var9 = this.field_1870.method_2410();
        if (var9 !== null) {
            arg0.method_119(1);
            if ((this.angle & 1) === 0) {
                arg0.method_118(var9[0]);
                arg0.method_118(var9[1]);
                arg0.method_118(var9[2]);
            } else {
                arg0.method_118(var9[2]);
                arg0.method_118(var9[1]);
                arg0.method_118(var9[0]);
            }
        } else {
            arg0.method_119(0);
        }
        arg0.method_118(this.field_1870.method_2411());
        arg0.method_119(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_120(this.modelData![var10].byteLength);
            arg0.pArrayBuffer(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 822 obf: bootstrap.vt._dsa
    method_2049(arg0: {
        // 822 obf: bootstrap._izn
        setPos: (arg0: number) => void;

        // 822 obf: bootstrap._giw
        method_119: (arg0: number) => void;

        // 822 obf: bootstrap._giy
        method_118: (arg0: unknown) => void;

        // 822 obf: bootstrap._izy
        method_120: (arg0: number) => void;

        // 822 obf: bootstrap._jaj
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_2048(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 822 obf: bootstrap.vt._dsc
    method_2050(arg0: Packet): { renderModel: ModelRT7; sourceModel: Model } {
        const var1 = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, arg0)
        } as {
            // 822 obf: bootstrap.vt._nk
            renderModel: ModelRT7;
            // 822 obf: bootstrap.vt._ns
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
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
