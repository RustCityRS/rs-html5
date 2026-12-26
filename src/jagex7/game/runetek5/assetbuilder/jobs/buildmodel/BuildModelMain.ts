import type { class_65 } from '../../../../../unidentified/class_65';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_15 } from '../../../../../unidentified/class_15';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { class_106 } from '../../../../../unidentified/class_106';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2<BuildModelMainResult>, 'method_1804' | 'method_1954' | 'method_1960' | 'method_1961'> = AssetJob2;
export type BuildModelMainResult = {
    // 855 obf: bootstrap.ko._ob
    renderModel: ModelRT7;

    // 855 obf: bootstrap.ko._od
    sourceModel?: Model;
};

// 855 obf: bootstrap.ko
export class BuildModelMain extends BuildModelMainBase {
    // 855 obf: bootstrap.ko._dsz
    field_2094: {
        method_1966: () => number[];
        method_1874: () => unknown[];
        method_1967: () => unknown;
        method_1968: () => unknown;
        method_1969: () => unknown;
        method_1970: () => unknown[];
        method_1971: () => unknown[];
        method_1972: () => unknown[];
        method_1973: () => unknown;
    };
    // 855 obf: bootstrap.ko._dta
    field_2116: number;
    // 855 obf: bootstrap.ko._dtb
    angle: number;
    // 855 obf: bootstrap.ko._fsl
    field_2117: unknown;
    // 855 obf: bootstrap.ko._jbg
    field_2166: { method_1874: () => unknown; method_1967: () => unknown; method_1968: () => unknown };
    // 855 obf: bootstrap.ko._nok
    field_2157: unknown;
    // 855 obf: bootstrap.ko._jbi
    modelData: ArrayBuffer[] | null;

    // 855 obf: bootstrap.ko.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._xrz
            method_1966: () => number[];

            // 855 obf: bootstrap._gfk
            method_1874: () => unknown[];

            // 855 obf: bootstrap._beq
            method_1967: () => Uint32Array<ArrayBufferLike> | null;

            // 855 obf: bootstrap._bes
            method_1968: () => Int32Array<ArrayBufferLike> | null;

            // 855 obf: bootstrap._xsa
            method_1969: () => boolean;

            // 855 obf: bootstrap._uoh
            method_1970: () => unknown[];

            // 855 obf: bootstrap._kji
            method_1971: () => unknown[];

            // 855 obf: bootstrap._khs
            method_1972: () => unknown[];

            // 855 obf: bootstrap._uol
            method_1973: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_15,
        arg6: unknown
    );
    // 855 obf: bootstrap.ko.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._xrz
            method_1966: () => number[];

            // 855 obf: bootstrap._gfk
            method_1874: () => unknown[];

            // 855 obf: bootstrap._beq
            method_1967: () => Uint32Array<ArrayBufferLike> | null;

            // 855 obf: bootstrap._bes
            method_1968: () => Int32Array<ArrayBufferLike> | null;

            // 855 obf: bootstrap._xsa
            method_1969: () => boolean;

            // 855 obf: bootstrap._uoh
            method_1970: () => unknown[];

            // 855 obf: bootstrap._kji
            method_1971: () => unknown[];

            // 855 obf: bootstrap._khs
            method_1972: () => unknown[];

            // 855 obf: bootstrap._uol
            method_1973: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap._gfk
            method_1874: () => unknown;

            // 855 obf: bootstrap._beq
            method_1967: () => unknown;

            // 855 obf: bootstrap._bes
            method_1968: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1703 ');
        }
        super(class_106.field_2066, AssetWorkerMessage2.field_2066, arg0);
        this.field_2094 = arg1;
        this.field_2116 = arg2;
        this.angle = arg3;
        this.field_2117 = arg4;
        this.field_2166 = arg5;
        this.field_2157 = arg6;
        this.modelData = null;
    }

    // 855 obf: bootstrap.ko._dpb
    method_1804(
        arg0: {
            // 855 obf: bootstrap._ucu
            method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_2094.method_1966();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_2116) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_2094.method_1874();
            let var5: number[] | undefined;
            if (this.field_2166 !== undefined) {
                var5 = this.field_2166.method_1874() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_778(Js5Archive.field_394, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.field_394, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 855 obf: bootstrap.ko._dpd
    method_1954(arg0: {
        // 855 obf: bootstrap._ghr
        method_179: (arg0: number) => void;

        // 855 obf: bootstrap._ghs
        method_178: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdn
        method_188: (arg0: number) => void;

        // 855 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_2166 !== undefined) {
            var1 = this.field_2166.method_1967() as unknown[];
            var2 = this.field_2166.method_1968() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_2094.method_1967() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_2094.method_1968() as unknown[];
        }
        arg0.method_179(this.field_2157 ? 1 : 0);
        arg0.method_179(this.field_2094.method_1969() || this.field_2117 ? 1 : 0);
        const var3 = this.field_2094.method_1970();
        if (var3 !== null) {
            arg0.method_179(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_178(var3[var4]);
            }
        } else {
            arg0.method_179(0);
        }
        if (var1 !== null) {
            arg0.method_179(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_178(var1[var5]);
            }
        } else {
            arg0.method_179(0);
        }
        const var6 = this.field_2094.method_1971();
        if (var6 !== null) {
            arg0.method_179(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_178(var6[var7]);
            }
        } else {
            arg0.method_179(0);
        }
        if (var2 !== null) {
            arg0.method_179(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_178(var2[var8]);
            }
        } else {
            arg0.method_179(0);
        }
        const var9 = this.field_2094.method_1972();
        if (var9 !== null) {
            arg0.method_179(1);
            if ((this.angle & 1) === 0) {
                arg0.method_178(var9[0]);
                arg0.method_178(var9[1]);
                arg0.method_178(var9[2]);
            } else {
                arg0.method_178(var9[2]);
                arg0.method_178(var9[1]);
                arg0.method_178(var9[0]);
            }
        } else {
            arg0.method_179(0);
        }
        arg0.method_178(this.field_2094.method_1973());
        arg0.method_179(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_188(this.modelData![var10].byteLength);
            arg0.pArrayBuffer(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 855 obf: bootstrap.ko._dpf
    method_1960(arg0: {
        // 855 obf: bootstrap._jde
        setPos: (arg0: number) => void;

        // 855 obf: bootstrap._ghr
        method_179: (arg0: number) => void;

        // 855 obf: bootstrap._ghs
        method_178: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdn
        method_188: (arg0: number) => void;

        // 855 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_1954(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 855 obf: bootstrap.ko._dph
    method_1961(arg0: Packet): BuildModelMainResult {
        const var1: BuildModelMainResult = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, arg0)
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
