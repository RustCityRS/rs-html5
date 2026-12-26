import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { AssetJobResult } from './AssetJobResult';
import { AssetWorkerBase } from './AssetWorkerBase';

const LocalAssetWorkerBase: new (
    ...args: ConstructorParameters<typeof AssetWorkerBase>
) => Omit<AssetWorkerBase, 'service' | 'method_2620'> = AssetWorkerBase;
// 858 obf: bootstrap.bif
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 858 obf: bootstrap.bif.job
    job: { method_1159: (arg0: Packet) => unknown; method_1160: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 858 obf: bootstrap.bif._mxk
    field_2214: { service: (arg0: LocalAssetWorker) => unknown; serializeForTransfer: (arg0: Packet) => void } | undefined;
    // 858 obf: bootstrap.bif._mxm
    field_2215: Packet;

    // 858 obf: bootstrap.bif.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_2214 = undefined;
        this.field_2215 = new Packet(0xa00000);
    }

    // 858 obf: bootstrap.bif._jjr
    method_1313(arg0: { method_1159: (arg0: Packet) => unknown; method_1160: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_2215.setPos(0);
        this.field_2214 = this.job!.method_1159(this.field_2215) as
            { service: (arg0: LocalAssetWorker) => unknown; serializeForTransfer: (arg0: Packet) => void } | undefined;
        (this.method_2618 as ((arg0_2: typeof arg0) => void) & typeof this.method_2618)(arg0);
    }

    // 858 obf: bootstrap.bif._pk
    service(): undefined;
    service(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_2214!.service(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2619 as ((
                    arg0: { method_1159: (arg0: Packet) => unknown; method_1160: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2619
            )(this.job, AssetJobResult.field_1137);
            this.job = this.field_2214 = undefined;
            return;
        } else {
            this.field_2215.setPos(0);
            this.field_2214!.serializeForTransfer(this.field_2215);
            const var2 = this.field_2215.getPos();
            this.field_2215.setPos(0);
            var1 = this.job.method_1160(this.field_2215, var2);
            (
                this.method_2619 as ((
                    arg0: { method_1159: (arg0: Packet) => unknown; method_1160: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2619
            )(this.job, AssetJobResult.field_1136, var1);
            this.job = this.field_2214 = undefined;
            return;
        }
    }

    // 858 obf: bootstrap.bif._eja
    method_2620(arg0: number[]): unknown {
        return TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
