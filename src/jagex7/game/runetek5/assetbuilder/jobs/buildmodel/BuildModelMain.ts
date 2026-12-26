import type { Js5ArchiveSettings } from '../../../../../js5/Js5ArchiveSettings';
import type { LocType } from '../../../config/loctype/LocType';
import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { LocTypeCustomisation } from '../../../config/loctype/LocTypeCustomisation';

import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { WorkerJobType2 } from '../../WorkerJobType2';
import { BuildModelWorker } from './BuildModelWorker';

const BuildModelMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2<BuildModelMainResult>, 'runFirst' | 'serializeForTransfer' | 'method_1159' | 'method_1160'> = AssetJob2;
export type BuildModelMainResult = {
    // 858 obf: bootstrap.xe._nk
    renderModel: ModelRT7;

    // 858 obf: bootstrap.xe._no
    sourceModel?: Model;
};

// 858 obf: bootstrap.xe
export class BuildModelMain extends BuildModelMainBase {
    // 858 obf: bootstrap.xe._dtt
    config: LocType;
    // 858 obf: bootstrap.xe._dtu
    shape: number;
    // 858 obf: bootstrap.xe._dtv
    angle: number;
    // 858 obf: bootstrap.xe._fse
    field_1215: unknown;
    // 858 obf: bootstrap.xe._jbg
    field_1852: LocTypeCustomisation | undefined;
    // 858 obf: bootstrap.xe._noa
    field_2311: unknown;
    // 858 obf: bootstrap.xe._jbi
    modelData: ArrayBuffer[] | null;
    // 858 obf: bootstrap.xe.<init>
    constructor(
        arg0: unknown,
        arg1: LocType,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: LocTypeCustomisation | undefined,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg6 === undefined) {
            throw new Error('1778 ');
        }
        super(WorkerJobType2.BUILD_MODEL, AssetWorkerMessage2.BUILD_MODEL, arg0);
        this.config = arg1;
        this.shape = arg2;
        this.angle = arg3;
        this.field_1215 = arg4;
        this.field_1852 = arg5;
        this.field_2311 = arg6;
        this.modelData = null;
    }

    // 858 obf: bootstrap.xe._dpv
    runFirst(
        arg0: {
            // 858 obf: bootstrap._ubj
            fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => { getData: () => ArrayBuffer };
        },
        arg1?: unknown,
        arg2?: unknown
    ): boolean | null | undefined {
        if (this.modelData === null) {
            let var1 = -1;
            const var2 = this.config.getModelShapes()!;
            for (let var3 = 0; var3 < var2.length; var3++) {
                if (var2[var3] === this.shape) {
                    var1 = var3;
                    break;
                }
            }
            if (var1 === -1) {
                return undefined;
            }
            const var4 = this.config.getModels$0()!;
            let var5: number[] | Int32Array | undefined;
            if (this.field_1852 !== undefined) {
                var5 = this.field_1852.getModels$0();
            }
            if (var5 === undefined) {
                var5 = var4[var1];
            }
            let var6 = true;
            for (let var7 = 0; var7 < var5.length; var7++) {
                if (var5[var7] !== -1) {
                    const var8 = arg0.fileReady(Js5Archive.JS5_MODELS, var5[var7], 0);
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
                    const var10 = arg0.getFile(Js5Archive.JS5_MODELS, var5[var9], 0, Js5FetchPriority.COPY);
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

    // 858 obf: bootstrap.xe._dpw
    serializeForTransfer(arg0: AssetTransferBuffer | Packet): void {
        let var1: number[] | Uint32Array | null | undefined;
        let var2: number[] | Int32Array | null | undefined;
        if (this.field_1852 !== undefined) {
            var1 = this.field_1852.getRecolD();
            var2 = this.field_1852.getRetexD();
        }
        if (var1 === undefined) {
            var1 = this.config.getRecolD();
        }
        if (var2 === undefined) {
            var2 = this.config.getRetexD();
        }
        arg0.p1(this.field_2311 ? 1 : 0);
        arg0.p1(this.config.getMirror() || this.field_1215 ? 1 : 0);
        const var3 = this.config.getRecolS();
        if (var3 !== null) {
            arg0.p1(var3.length);
            for (let var4 = 0; var4 < var3.length; var4++) {
                arg0.p2(var3[var4]);
            }
        } else {
            arg0.p1(0);
        }
        if (var1 !== null) {
            arg0.p1(var1.length);
            for (let var5 = 0; var5 < var1.length; var5++) {
                arg0.p2(var1[var5]);
            }
        } else {
            arg0.p1(0);
        }
        const var6 = this.config.getRetexS();
        if (var6 !== null) {
            arg0.p1(var6.length);
            for (let var7 = 0; var7 < var6.length; var7++) {
                arg0.p2(var6[var7]);
            }
        } else {
            arg0.p1(0);
        }
        if (var2 !== null) {
            arg0.p1(var2.length);
            for (let var8 = 0; var8 < var2.length; var8++) {
                arg0.p2(var2[var8]);
            }
        } else {
            arg0.p1(0);
        }
        const var9 = this.config.getResize();
        if (var9 !== null) {
            arg0.p1(1);
            if ((this.angle & 1) === 0) {
                arg0.p2(var9[0]);
                arg0.p2(var9[1]);
                arg0.p2(var9[2]);
            } else {
                arg0.p2(var9[2]);
                arg0.p2(var9[1]);
                arg0.p2(var9[0]);
            }
        } else {
            arg0.p1(0);
        }
        arg0.p2(this.config.getAmbient());
        arg0.p1(this.modelData!.length);
        for (let var10 = 0; var10 < this.modelData!.length; var10++) {
            arg0.p4(this.modelData![var10].byteLength);
            arg0.pArrayBuffer(this.modelData![var10], 0, this.modelData![var10].byteLength);
        }
    }

    // 858 obf: bootstrap.xe._dpx
    method_1159(arg0: Packet): BuildModelWorker {
        this.serializeForTransfer(arg0);
        arg0.setPos(0);
        return new BuildModelWorker(arg0);
    }

    // 858 obf: bootstrap.xe._dpy
    method_1160(arg0: Packet): BuildModelMainResult {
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
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
