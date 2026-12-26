import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _fyf = serializeToPacket

// 789 obf: bootstrap.zf
export class TextureInfo {
    // 789 obf: bootstrap.zf._wfr
    atlasSlotID: number | undefined;
    // 789 obf: bootstrap.zf._wfs
    readonly textureId: number | undefined;
    // 789 obf: bootstrap.zf._bov
    textureSize: number | undefined;
    // 789 obf: bootstrap.zf._kxl
    readonly method_126: boolean | undefined;
    // 789 obf: bootstrap.zf._cua
    alphaMode: number | undefined;

    // 789 obf: bootstrap.zf.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_46();
            this.textureSize = arg4.method_46();
            this.method_126 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_126 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 789 obf: bootstrap.zf._wft
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 789 obf: bootstrap.zf._fyf
    method_209(arg0: {
        method_186: (arg0: number | undefined) => void;
        method_187: (arg0: number | undefined) => void;
        method_196: (arg0: number | undefined) => void;
    }): void {
        arg0.method_186(this.textureId);
        arg0.method_186(this.textureSize);
        arg0.method_187(this.method_126 ? 1 : 0);
        arg0.method_187(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_196(-1);
        } else {
            arg0.method_196(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
