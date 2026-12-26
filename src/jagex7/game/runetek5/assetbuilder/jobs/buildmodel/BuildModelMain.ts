import type { class_136 } from '../../../../../unidentified/class_136';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_7 } from '../../../../../unidentified/class_7';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { class_137 } from '../../../../../unidentified/class_137';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1785' | 'method_2148' | 'method_2149' | 'method_2150'> = AssetJob2;
// 783 obf: bootstrap.bja
export class BuildModelMain extends BuildModelMainBase {
    // 783 obf: bootstrap.bja._dta
    field_2307: {
        method_3729: () => number[];
        method_1779: () => unknown[];
        method_1783: () => unknown;
        method_1784: () => unknown;
        method_3730: () => unknown;
        method_1789: () => unknown[];
        method_1790: () => unknown[];
        method_1791: () => unknown[];
        method_1792: () => unknown;
    };
    // 783 obf: bootstrap.bja._dtb
    field_2308: number;
    // 783 obf: bootstrap.bja._dtc
    angle: number;
    // 783 obf: bootstrap.bja._fon
    field_2564: unknown;
    // 783 obf: bootstrap.bja._iqf
    field_1767: { method_1779: () => unknown; method_1783: () => unknown; method_1784: () => unknown };
    // 783 obf: bootstrap.bja._muc
    field_3796: unknown;
    // 783 obf: bootstrap.bja._iqg
    modelData: ArrayBuffer[] | null;

    // 783 obf: bootstrap.bja.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._vxi
            method_3729: () => number[];

            // 783 obf: bootstrap._gak
            method_1779: () => unknown[];

            // 783 obf: bootstrap._bem
            method_1783: () => Uint32Array<ArrayBufferLike> | null;

            // 783 obf: bootstrap._beo
            method_1784: () => Int32Array<ArrayBufferLike> | null;

            // 783 obf: bootstrap._vxj
            method_3730: () => boolean;

            // 783 obf: bootstrap._tbx
            method_1789: () => unknown[];

            // 783 obf: bootstrap._jxy
            method_1790: () => unknown[];

            // 783 obf: bootstrap._jwo
            method_1791: () => unknown[];

            // 783 obf: bootstrap._tcc
            method_1792: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_7,
        arg6: unknown
    );
    // 783 obf: bootstrap.bja.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._vxi
            method_3729: () => number[];

            // 783 obf: bootstrap._gak
            method_1779: () => unknown[];

            // 783 obf: bootstrap._bem
            method_1783: () => Uint32Array<ArrayBufferLike> | null;

            // 783 obf: bootstrap._beo
            method_1784: () => Int32Array<ArrayBufferLike> | null;

            // 783 obf: bootstrap._vxj
            method_3730: () => boolean;

            // 783 obf: bootstrap._tbx
            method_1789: () => unknown[];

            // 783 obf: bootstrap._jxy
            method_1790: () => unknown[];

            // 783 obf: bootstrap._jwo
            method_1791: () => unknown[];

            // 783 obf: bootstrap._tcc
            method_1792: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap._gak
            method_1779: () => unknown;

            // 783 obf: bootstrap._bem
            method_1783: () => unknown;

            // 783 obf: bootstrap._beo
            method_1784: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1771 ');
        }
        super(class_137.field_1733, AssetWorkerMessage2.field_1733, arg0);
        this.field_2307 = arg1;
        this.field_2308 = arg2;
        this.angle = arg3;
        this.field_2564 = arg4;
        this.field_1767 = arg5;
        this.field_3796 = arg6;
        this.modelData = null;
    }

    // 783 obf: bootstrap.bja._dpg
    method_1785(
        arg0: {
            // 783 obf: bootstrap._ssf
            method_582: (arg0: class_136, arg1: number, arg2: number) => boolean;

            // 783 obf: bootstrap.getFile
            getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_2307.method_3729();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_2308) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_2307.method_1779();
            let var5: number[] | undefined;
            if (this.field_1767 !== undefined) {
                var5 = this.field_1767.method_1779() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_582(Js5Archive.field_996, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.field_996, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 783 obf: bootstrap.bja._dpi
    method_2148(arg0: {
        // 783 obf: bootstrap._gby
        method_454: (arg0: number) => void;

        // 783 obf: bootstrap._gbz
        method_456: (arg0: unknown) => void;

        // 783 obf: bootstrap._isk
        method_458: (arg0: number) => void;

        // 783 obf: bootstrap._isw
        method_467: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_1767 !== undefined) {
            var1 = this.field_1767.method_1783() as unknown[];
            var2 = this.field_1767.method_1784() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_2307.method_1783() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_2307.method_1784() as unknown[];
        }
        arg0.method_454(this.field_3796 ? 1 : 0);
        arg0.method_454(this.field_2307.method_3730() || this.field_2564 ? 1 : 0);
        const var3 = this.field_2307.method_1789();
        if (var3 !== null) {
            arg0.method_454(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_456(var3[var4]);
            }
        } else {
            arg0.method_454(0);
        }
        if (var1 !== null) {
            arg0.method_454(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_456(var1[var5]);
            }
        } else {
            arg0.method_454(0);
        }
        const var6 = this.field_2307.method_1790();
        if (var6 !== null) {
            arg0.method_454(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_456(var6[var7]);
            }
        } else {
            arg0.method_454(0);
        }
        if (var2 !== null) {
            arg0.method_454(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_456(var2[var8]);
            }
        } else {
            arg0.method_454(0);
        }
        const var9 = this.field_2307.method_1791();
        if (var9 !== null) {
            arg0.method_454(1);
            if ((this.angle & 1) === 0) {
                arg0.method_456(var9[0]);
                arg0.method_456(var9[1]);
                arg0.method_456(var9[2]);
            } else {
                arg0.method_456(var9[2]);
                arg0.method_456(var9[1]);
                arg0.method_456(var9[0]);
            }
        } else {
            arg0.method_454(0);
        }
        arg0.method_456(this.field_2307.method_1792());
        arg0.method_454(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_458(this.modelData![var10].byteLength);
            arg0.method_467(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 783 obf: bootstrap.bja._dpj
    method_2149(arg0: {
        // 783 obf: bootstrap._isb
        setPos: (arg0: number) => void;

        // 783 obf: bootstrap._gby
        method_454: (arg0: number) => void;

        // 783 obf: bootstrap._gbz
        method_456: (arg0: unknown) => void;

        // 783 obf: bootstrap._isk
        method_458: (arg0: number) => void;

        // 783 obf: bootstrap._isw
        method_467: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_2148(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 783 obf: bootstrap.bja._dpk
    method_2150(arg0: Packet): { renderModel: ModelRT7; sourceModel: Model } {
        const var1 = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, arg0)
        } as {
            // 783 obf: bootstrap.bja._nj
            renderModel: ModelRT7;
            // 783 obf: bootstrap.bja._no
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
