import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_164 } from '../../../unidentified/class_164';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_164>) => Omit<class_164, 'method_452' | 'method_1913'> =
    class_164;
// 780 obf: bootstrap.baz
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 780 obf: bootstrap.baz.job
    job: { method_1867: (arg0: Packet) => unknown; method_1868: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 780 obf: bootstrap.baz._mje
    field_4079: { method_452: (arg0: LocalAssetWorker) => unknown; method_1866: (arg0: Packet) => void } | undefined;
    // 780 obf: bootstrap.baz._mjg
    field_4080: Packet;

    // 780 obf: bootstrap.baz.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_4079 = undefined;
        this.field_4080 = new Packet(0xa00000);
    }

    // 780 obf: bootstrap.baz._iys
    method_1979(arg0: { method_1867: (arg0: Packet) => unknown; method_1868: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_4080.setPos(0);
        this.field_4079 = this.job!.method_1867(this.field_4080) as
            { method_452: (arg0: LocalAssetWorker) => unknown; method_1866: (arg0: Packet) => void } | undefined;
        (this.method_2907 as ((arg0_2: typeof arg0) => void) & typeof this.method_2907)(arg0);
    }

    // 780 obf: bootstrap.baz._oy
    method_452(): undefined;
    method_452(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_4079!.method_452(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2908 as ((
                    arg0: { method_1867: (arg0: Packet) => unknown; method_1868: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2908
            )(this.job, AssetJobResult.field_2531);
            this.job = this.field_4079 = undefined;
            return;
        } else {
            this.field_4080.setPos(0);
            this.field_4079!.method_1866(this.field_4080);
            const var2 = this.field_4080.getPos();
            this.field_4080.setPos(0);
            var1 = this.job.method_1868(this.field_4080, var2);
            (
                this.method_2908 as ((
                    arg0: { method_1867: (arg0: Packet) => unknown; method_1868: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2908
            )(this.job, AssetJobResult.field_2530, var1);
            this.job = this.field_4079 = undefined;
            return;
        }
    }

    // 780 obf: bootstrap.baz._ehc
    method_1913(arg0: number[]): unknown {
        return TextureAtlasManager.method_966(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
