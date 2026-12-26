import type { class_45 } from '../../../../../unidentified/class_45';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { class_29 } from '../../../../../unidentified/class_29';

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
) => Omit<AssetJob2<BuildModelMainResult>, 'method_985' | 'method_1534' | 'method_1535' | 'method_1536'> = AssetJob2;
export type BuildModelMainResult = {
    // 854 obf: bootstrap.zm._nv
    renderModel: ModelRT7;

    // 854 obf: bootstrap.zm._oa
    sourceModel?: Model;
};

// 854 obf: bootstrap.zm
export class BuildModelMain extends BuildModelMainBase {
    // 854 obf: bootstrap.zm._dtq
    field_1579: {
        method_3751: () => number[];
        method_1680: () => unknown[];
        method_2008: () => unknown;
        method_2009: () => unknown;
        method_3752: () => unknown;
        method_2011: () => unknown[];
        method_2012: () => unknown[];
        method_2013: () => unknown[];
        method_2014: () => unknown;
    };
    // 854 obf: bootstrap.zm._dts
    field_1580: number;
    // 854 obf: bootstrap.zm._dtu
    angle: number;
    // 854 obf: bootstrap.zm._fsq
    field_1698: unknown;
    // 854 obf: bootstrap.zm._jbi
    field_2010: { method_1680: () => unknown; method_2008: () => unknown; method_2009: () => unknown };
    // 854 obf: bootstrap.zm._nol
    field_3883: unknown;
    // 854 obf: bootstrap.zm._jbj
    modelData: ArrayBuffer[] | null;

    // 854 obf: bootstrap.zm.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._xrq
            method_3751: () => number[];

            // 854 obf: bootstrap._gfr
            method_1680: () => unknown[];

            // 854 obf: bootstrap._beu
            method_2008: () => Uint32Array<ArrayBufferLike> | null;

            // 854 obf: bootstrap._bev
            method_2009: () => Int32Array<ArrayBufferLike> | null;

            // 854 obf: bootstrap._xrr
            method_3752: () => boolean;

            // 854 obf: bootstrap._uoc
            method_2011: () => unknown[];

            // 854 obf: bootstrap._kip
            method_2012: () => unknown[];

            // 854 obf: bootstrap._khf
            method_2013: () => unknown[];

            // 854 obf: bootstrap._uoi
            method_2014: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_29,
        arg6: unknown
    );
    // 854 obf: bootstrap.zm.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._xrq
            method_3751: () => number[];

            // 854 obf: bootstrap._gfr
            method_1680: () => unknown[];

            // 854 obf: bootstrap._beu
            method_2008: () => Uint32Array<ArrayBufferLike> | null;

            // 854 obf: bootstrap._bev
            method_2009: () => Int32Array<ArrayBufferLike> | null;

            // 854 obf: bootstrap._xrr
            method_3752: () => boolean;

            // 854 obf: bootstrap._uoc
            method_2011: () => unknown[];

            // 854 obf: bootstrap._kip
            method_2012: () => unknown[];

            // 854 obf: bootstrap._khf
            method_2013: () => unknown[];

            // 854 obf: bootstrap._uoi
            method_2014: () => number;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap._gfr
            method_1680: () => unknown;

            // 854 obf: bootstrap._beu
            method_2008: () => unknown;

            // 854 obf: bootstrap._bev
            method_2009: () => unknown;
        },
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1912 ');
        }
        super(class_106.field_1027, AssetWorkerMessage2.field_1027, arg0);
        this.field_1579 = arg1;
        this.field_1580 = arg2;
        this.angle = arg3;
        this.field_1698 = arg4;
        this.field_2010 = arg5;
        this.field_3883 = arg6;
        this.modelData = null;
    }

    // 854 obf: bootstrap.zm._dpx
    method_985(
        arg0: {
            // 854 obf: bootstrap._ucq
            method_589: (arg0: class_45, arg1: number, arg2: number) => boolean;

            // 854 obf: bootstrap.getFile
            getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.field_1579.method_3751();
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.field_1580) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.field_1579.method_1680();
            let var5: number[] | undefined;
            if (this.field_2010 !== undefined) {
                var5 = this.field_2010.method_1680() as number[];
            }
            if (var5 === undefined) {
                var5 = var4[var1] as number[];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.method_589(Js5Archive.field_655, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.field_655, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 854 obf: bootstrap.zm._dpz
    method_1534(arg0: {
        // 854 obf: bootstrap._ghz
        method_149: (arg0: number) => void;

        // 854 obf: bootstrap._gib
        method_151: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        let var1: unknown[] | undefined;
        let var2: unknown[] | undefined;
        if (this.field_2010 !== undefined) {
            var1 = this.field_2010.method_2008() as unknown[];
            var2 = this.field_2010.method_2009() as unknown[];
        }
        if (var1 === undefined) {
            var1 = this.field_1579.method_2008() as unknown[];
        }
        if (var2 === undefined) {
            var2 = this.field_1579.method_2009() as unknown[];
        }
        arg0.method_149(this.field_3883 ? 1 : 0);
        arg0.method_149(this.field_1579.method_3752() || this.field_1698 ? 1 : 0);
        const var3 = this.field_1579.method_2011();
        if (var3 !== null) {
            arg0.method_149(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.method_151(var3[var4]);
            }
        } else {
            arg0.method_149(0);
        }
        if (var1 !== null) {
            arg0.method_149(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.method_151(var1[var5]);
            }
        } else {
            arg0.method_149(0);
        }
        const var6 = this.field_1579.method_2012();
        if (var6 !== null) {
            arg0.method_149(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.method_151(var6[var7]);
            }
        } else {
            arg0.method_149(0);
        }
        if (var2 !== null) {
            arg0.method_149(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.method_151(var2[var8]);
            }
        } else {
            arg0.method_149(0);
        }
        const var9 = this.field_1579.method_2013();
        if (var9 !== null) {
            arg0.method_149(1);
            if ((this.angle & 1) === 0) {
                arg0.method_151(var9[0]);
                arg0.method_151(var9[1]);
                arg0.method_151(var9[2]);
            } else {
                arg0.method_151(var9[2]);
                arg0.method_151(var9[1]);
                arg0.method_151(var9[0]);
            }
        } else {
            arg0.method_149(0);
        }
        arg0.method_151(this.field_1579.method_2014());
        arg0.method_149(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.method_153(this.modelData![var10].byteLength);
            arg0.pArrayBuffer(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 854 obf: bootstrap.zm._dqb
    method_1535(arg0: {
        // 854 obf: bootstrap._jda
        setPos: (arg0: number) => void;

        // 854 obf: bootstrap._ghz
        method_149: (arg0: number) => void;

        // 854 obf: bootstrap._gib
        method_151: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): BuildModelWorker {
        this.method_1534(arg0);
        arg0.setPos(0);
        return new (BuildModelWorker as (new (arg0_2: typeof arg0) => BuildModelWorker) & typeof BuildModelWorker)(arg0);
    }

    // 854 obf: bootstrap.zm._dqc
    method_1536(arg0: Packet): BuildModelMainResult {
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
