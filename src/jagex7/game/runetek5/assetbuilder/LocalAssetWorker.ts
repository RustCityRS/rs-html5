import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_112 } from '../../../unidentified/class_112';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_112>) => Omit<class_112, 'service' | 'method_2682'> =
    class_112;
// 831 obf: bootstrap.bzb
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 831 obf: bootstrap.bzb.job
    job: { method_2781: (arg0: Packet) => unknown; method_2699: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 831 obf: bootstrap.bzb._mzc
    field_3330: { service: (arg0: LocalAssetWorker) => unknown; method_2698: (arg0: Packet) => void } | undefined;
    // 831 obf: bootstrap.bzb._mzd
    field_3331: Packet;

    // 831 obf: bootstrap.bzb.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_3330 = undefined;
        this.field_3331 = new Packet(0xa00000);
    }

    // 831 obf: bootstrap.bzb._jlv
    method_2700(arg0: { method_2781: (arg0: Packet) => unknown; method_2699: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_3331.setPos(0);
        this.field_3330 = this.job!.method_2781(this.field_3331) as
            { service: (arg0: LocalAssetWorker) => unknown; method_2698: (arg0: Packet) => void } | undefined;
        (this.method_2680 as ((arg0_2: typeof arg0) => void) & typeof this.method_2680)(arg0);
    }

    // 831 obf: bootstrap.bzb._pz
    service(): undefined;
    service(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_3330!.service(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2681 as ((
                    arg0: { method_2781: (arg0: Packet) => unknown; method_2699: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2681
            )(this.job, AssetJobResult.field_3151);
            this.job = this.field_3330 = undefined;
            return;
        } else {
            this.field_3331.setPos(0);
            this.field_3330!.method_2698(this.field_3331);
            const var2 = this.field_3331.getPos();
            this.field_3331.setPos(0);
            var1 = this.job.method_2699(this.field_3331, var2);
            (
                this.method_2681 as ((
                    arg0: { method_2781: (arg0: Packet) => unknown; method_2699: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2681
            )(this.job, AssetJobResult.field_3150, var1);
            this.job = this.field_3330 = undefined;
            return;
        }
    }

    // 831 obf: bootstrap.bzb._eme
    method_2682(arg0: number[]): unknown {
        return TextureAtlasManager.method_821(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
