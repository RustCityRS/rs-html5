import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_18 } from '../../../unidentified/class_18';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_18>) => Omit<class_18, 'service' | 'method_1953'> = class_18;
// 855 obf: bootstrap.lc
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 855 obf: bootstrap.lc.job
    job: { method_1960: (arg0: Packet) => unknown; method_1961: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 855 obf: bootstrap.lc._mxn
    field_3130: { service: (arg0: LocalAssetWorker) => unknown; method_1954: (arg0: Packet) => void } | undefined;
    // 855 obf: bootstrap.lc._mxp
    field_3131: Packet;

    // 855 obf: bootstrap.lc.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_3130 = undefined;
        this.field_3131 = Packet(0xa00000);
    }

    // 855 obf: bootstrap.lc._jjm
    method_2001(arg0: { method_1960: (arg0: Packet) => unknown; method_1961: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_3131.setPos(0);
        this.field_3130 = this.job!.method_1960(this.field_3131) as
            { service: (arg0: LocalAssetWorker) => unknown; method_1954: (arg0: Packet) => void } | undefined;
        (this.method_2805 as ((arg0_2: typeof arg0) => void) & typeof this.method_2805)(arg0);
    }

    // 855 obf: bootstrap.lc._pn
    service(): undefined;
    service(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_3130!.service(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2806 as ((
                    arg0: { method_1960: (arg0: Packet) => unknown; method_1961: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2806
            )(this.job, AssetJobResult.field_2160);
            this.job = this.field_3130 = undefined;
            return;
        } else {
            this.field_3131.setPos(0);
            this.field_3130!.method_1954(this.field_3131);
            const var2 = this.field_3131.getPos();
            this.field_3131.setPos(0);
            var1 = this.job.method_1961(this.field_3131, var2);
            (
                this.method_2806 as ((
                    arg0: { method_1960: (arg0: Packet) => unknown; method_1961: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2806
            )(this.job, AssetJobResult.field_2159, var1);
            this.job = this.field_3130 = undefined;
            return;
        }
    }

    // 855 obf: bootstrap.lc._eim
    method_1953(arg0: number[]): unknown {
        return TextureAtlasManager.method_765(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
