import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_117 } from '../../../unidentified/class_117';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_117>) => Omit<class_117, 'method_46' | 'method_2681'> =
    class_117;
// 783 obf: bootstrap.bdm
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 783 obf: bootstrap.bdm.job
    job: { method_2149: (arg0: Packet) => unknown; method_2150: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 783 obf: bootstrap.bdm._mir
    field_3788: { method_46: (arg0: LocalAssetWorker) => unknown; method_2148: (arg0: Packet) => void } | undefined;
    // 783 obf: bootstrap.bdm._mis
    field_3789: Packet;

    // 783 obf: bootstrap.bdm.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_3788 = undefined;
        this.field_3789 = new Packet(0xa00000);
    }

    // 783 obf: bootstrap.bdm._iym
    method_2202(arg0: { method_2149: (arg0: Packet) => unknown; method_2150: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_3789.setPos(0);
        this.field_3788 = this.job!.method_2149(this.field_3789) as
            { method_46: (arg0: LocalAssetWorker) => unknown; method_2148: (arg0: Packet) => void } | undefined;
        (this.method_2679 as ((arg0_2: typeof arg0) => void) & typeof this.method_2679)(arg0);
    }

    // 783 obf: bootstrap.bdm._pf
    method_46(): undefined;
    method_46(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_3788!.method_46(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2680 as ((
                    arg0: { method_2149: (arg0: Packet) => unknown; method_2150: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2680
            )(this.job, AssetJobResult.field_2589);
            this.job = this.field_3788 = undefined;
            return;
        } else {
            this.field_3789.setPos(0);
            this.field_3788!.method_2148(this.field_3789);
            const var2 = this.field_3789.getPos();
            this.field_3789.setPos(0);
            var1 = this.job.method_2150(this.field_3789, var2);
            (
                this.method_2680 as ((
                    arg0: { method_2149: (arg0: Packet) => unknown; method_2150: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2680
            )(this.job, AssetJobResult.field_2588, var1);
            this.job = this.field_3788 = undefined;
            return;
        }
    }

    // 783 obf: bootstrap.bdm._egs
    method_2681(arg0: number[]): unknown {
        return TextureAtlasManager.method_1060(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
