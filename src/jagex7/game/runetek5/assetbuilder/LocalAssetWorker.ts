import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_127 } from '../../../unidentified/class_127';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_127>) => Omit<class_127, 'service' | 'method_2482'> =
    class_127;
// 822 obf: bootstrap.vq
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 822 obf: bootstrap.vq.job
    job: { method_2049: (arg0: Packet) => unknown; method_2050: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 822 obf: bootstrap.vq._msl
    field_4108: { service: (arg0: LocalAssetWorker) => unknown; method_2048: (arg0: Packet) => void } | undefined;
    // 822 obf: bootstrap.vq._msn
    field_4109: Packet;

    // 822 obf: bootstrap.vq.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_4108 = undefined;
        this.field_4109 = new Packet(0xa00000);
    }

    // 822 obf: bootstrap.vq._jfu
    method_2116(arg0: { method_2049: (arg0: Packet) => unknown; method_2050: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_4109.setPos(0);
        this.field_4108 = this.job!.method_2049(this.field_4109) as
            { service: (arg0: LocalAssetWorker) => unknown; method_2048: (arg0: Packet) => void } | undefined;
        (this.method_2480 as ((arg0_2: typeof arg0) => void) & typeof this.method_2480)(arg0);
    }

    // 822 obf: bootstrap.vq._pj
    service(): undefined;
    service(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_4108!.service(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2481 as ((
                    arg0: { method_2049: (arg0: Packet) => unknown; method_2050: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2481
            )(this.job, AssetJobResult.field_1860);
            this.job = this.field_4108 = undefined;
            return;
        } else {
            this.field_4109.setPos(0);
            this.field_4108!.method_2048(this.field_4109);
            const var2 = this.field_4109.getPos();
            this.field_4109.setPos(0);
            var1 = this.job.method_2050(this.field_4109, var2);
            (
                this.method_2481 as ((
                    arg0: { method_2049: (arg0: Packet) => unknown; method_2050: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2481
            )(this.job, AssetJobResult.field_1859, var1);
            this.job = this.field_4108 = undefined;
            return;
        }
    }

    // 822 obf: bootstrap.vq._els
    method_2482(arg0: number[]): unknown {
        return TextureAtlasManager.method_203(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
