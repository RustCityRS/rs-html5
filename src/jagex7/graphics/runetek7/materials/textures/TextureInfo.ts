import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _fve = serializeToPacket

// 783 obf: bootstrap.yt
export class TextureInfo {
    // 783 obf: bootstrap.yt._vsb
    atlasSlotID: number | undefined;
    // 783 obf: bootstrap.yt._vsd
    readonly textureId: number | undefined;
    // 783 obf: bootstrap.yt._boq
    textureSize: number | undefined;
    // 783 obf: bootstrap.yt._kte
    readonly method_797: boolean | undefined;
    // 783 obf: bootstrap.yt._cte
    alphaMode: number | undefined;

    // 783 obf: bootstrap.yt.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_171();
            this.textureSize = arg4.method_171();
            this.method_797 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_797 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 783 obf: bootstrap.yt._vse
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 783 obf: bootstrap.yt._fve
    method_798(arg0: {
        method_456: (arg0: number | undefined) => void;
        method_454: (arg0: number | undefined) => void;
        method_458: (arg0: number | undefined) => void;
    }): void {
        arg0.method_456(this.textureId);
        arg0.method_456(this.textureSize);
        arg0.method_454(this.method_797 ? 1 : 0);
        arg0.method_454(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_458(-1);
        } else {
            arg0.method_458(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
