import { Packet } from '../../../bytepacking/Packet';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { class_84 } from '../../../unidentified/class_84';
import { AssetJobResult } from './AssetJobResult';

const LocalAssetWorkerBase: new (...args: ConstructorParameters<typeof class_84>) => Omit<class_84, 'service' | 'method_2004'> = class_84;
// 854 obf: bootstrap.su
export class LocalAssetWorker extends LocalAssetWorkerBase {
    // 854 obf: bootstrap.su.job
    job: { method_1535: (arg0: Packet) => unknown; method_1536: (arg0: Packet, arg1: unknown) => unknown } | undefined;
    // 854 obf: bootstrap.su._mxp
    field_3625: { service: (arg0: LocalAssetWorker) => unknown; method_1534: (arg0: Packet) => void } | undefined;
    // 854 obf: bootstrap.su._mxq
    field_3626: Packet;

    // 854 obf: bootstrap.su.<init>
    constructor(arg0: number, arg1: number) {
        super(arg0, 1);
        this.job = undefined;
        this.field_3625 = undefined;
        this.field_3626 = Packet(0xa00000);
    }

    // 854 obf: bootstrap.su._jjj
    method_1800(arg0: { method_1535: (arg0: Packet) => unknown; method_1536: (arg0: Packet, arg1: unknown) => unknown } | undefined): void {
        this.job = arg0;
        this.field_3626.setPos(0);
        this.field_3625 = this.job!.method_1535(this.field_3626) as
            { service: (arg0: LocalAssetWorker) => unknown; method_1534: (arg0: Packet) => void } | undefined;
        (this.method_2002 as ((arg0_2: typeof arg0) => void) & typeof this.method_2002)(arg0);
    }

    // 854 obf: bootstrap.su._pu
    service(): undefined;
    service(this: LocalAssetWorker): undefined {
        let var1: unknown;

        if (this.job === undefined) {
            return;
        }
        var1 = this.field_3625!.service(this);
        if (var1 === null) {
            return;
        } else if (var1 === undefined) {
            (
                this.method_2003 as ((
                    arg0: { method_1535: (arg0: Packet) => unknown; method_1536: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number
                ) => void) &
                    typeof this.method_2003
            )(this.job, AssetJobResult.field_1571);
            this.job = this.field_3625 = undefined;
            return;
        } else {
            this.field_3626.setPos(0);
            this.field_3625!.method_1534(this.field_3626);
            const var2 = this.field_3626.getPos();
            this.field_3626.setPos(0);
            var1 = this.job.method_1536(this.field_3626, var2);
            (
                this.method_2003 as ((
                    arg0: { method_1535: (arg0: Packet) => unknown; method_1536: (arg0: Packet, arg1: unknown) => unknown },
                    arg1: number,
                    arg2: typeof var1
                ) => void) &
                    typeof this.method_2003
            )(this.job, AssetJobResult.field_1570, var1);
            this.job = this.field_3625 = undefined;
            return;
        }
    }

    // 854 obf: bootstrap.su._ejk
    method_2004(arg0: number[]): unknown {
        return TextureAtlasManager.method_454(arg0);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
