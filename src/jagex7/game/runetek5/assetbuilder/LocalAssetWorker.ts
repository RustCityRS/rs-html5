import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_184 } from '../../../unidentified/class_184';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_184>) => Omit<class_184, 'method_138' | 'method_2690'> =
    class_184;
// 789 obf: bootstrap.ty
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 789 obf: bootstrap.ty.job
    job: { method_2679: (arg0: Packet) => unknown; method_2680: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 789 obf: bootstrap.ty._mnr
    field_4222: { method_138: (arg0: LocalAssetWorker) => unknown; method_2678: (arg0: Packet) => void } | undefined;
    // 789 obf: bootstrap.ty._mns
    field_4223: Packet;

    // 789 obf: bootstrap.ty.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_4222 = undefined;
        this.field_4223 = new Packet(0xa00000);
    }

    // 789 obf: bootstrap.ty._jao
    method_2743(arg0: { method_2679: (arg0: Packet) => unknown; method_2680: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_4223.setPos(0);
        this.field_4222 = this.job!.method_2679(this.field_4223) as
            { method_138: (arg0: LocalAssetWorker) => unknown; method_2678: (arg0: Packet) => void } | undefined;
        (this.method_3838 as ((arg0_2: typeof arg0) => void) & typeof this.method_3838)(arg0);
    }

    // 789 obf: bootstrap.ty._ph
    method_138(): undefined;
    method_138(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_4222!.method_138(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_3839 as ((
                    arg0: { method_2679: (arg0: Packet) => unknown; method_2680: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_3839
            )(this.job, AssetJobResult.field_3099);
            this.job = this.field_4222 = undefined;
            return;
        } else {
            this.field_4223.setPos(0);
            this.field_4222!.method_2678(this.field_4223);
            const var2 = this.field_4223.getPos();
            this.field_4223.setPos(0);
            var1 = this.job.method_2680(this.field_4223, var2);
            (
                this.method_3839 as ((
                    arg0: { method_2679: (arg0: Packet) => unknown; method_2680: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_3839
            )(this.job, AssetJobResult.field_3098, var1);
            this.job = this.field_4222 = undefined;
            return;
        }
    }

    // 789 obf: bootstrap.ty._ejd
    method_2690(arg0: number[]): unknown {
        return TextureAtlasManager.method_550(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
