import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_117 } from './class_117';
import { class_5 } from './class_5';
// 855 obf: bootstrap.bam
export class class_1 extends class_5 {
    // 855 obf: bootstrap.bam._cui
    squareX: unknown;
    // 855 obf: bootstrap.bam._cuj
    squareZ: unknown;
    // 855 obf: bootstrap.bam._gby
    requestedLod: unknown;
    // 855 obf: bootstrap.bam._bnn
    waterPatches: unknown;
    // 855 obf: bootstrap.bam._gca
    tileHeights: unknown;
    // 855 obf: bootstrap.bam._gcb
    tilesPerSquare: number;
    // 855 obf: bootstrap.bam._gcc
    field_2881: unknown;

    // 855 obf: bootstrap.bam.<init>
    constructor(
        arg0: number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 855 obf: bootstrap.bam.<init>
    constructor(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown, arg5?: unknown, arg6?: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('982 ');
        }
        super(class_117.field_2070, AssetWorkerMessage.field_2070, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.waterPatches = arg4;
        this.tileHeights = arg5;
        this.tilesPerSquare = arg6;
        this.field_2881 = null;
    }

    // 855 obf: bootstrap.bam._dpb
    method_1804(
        arg0?: unknown,
        arg1?: unknown
    ): {
        field_2092: { requestedLod: unknown; waterPatches: unknown; tileHeights: unknown; tilesPerSquare: number };
        field_2093: unknown[];
    } {
        const var1 = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const var2: unknown[] = [];
        return {
            field_2092: var1,
            field_2093: var2
        };
    }

    // 855 obf: bootstrap.bam._gce
    method_1805(arg0: unknown): void {
        this.field_2881 = arg0;
    }

    // 855 obf: bootstrap.bam._dow
    method_1806(): unknown {
        return this.field_2881;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
