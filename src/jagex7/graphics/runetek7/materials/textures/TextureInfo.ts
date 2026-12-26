import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _gbx = serializeToPacket

// 831 obf: bootstrap.rz
export class TextureInfo {
    // 831 obf: bootstrap.rz._xia
    atlasSlotID: number | undefined;
    // 831 obf: bootstrap.rz._xic
    readonly textureId: number | undefined;
    // 831 obf: bootstrap.rz._bpy
    textureSize: number | undefined;
    // 831 obf: bootstrap.rz._lhv
    readonly method_750: boolean | undefined;
    // 831 obf: bootstrap.rz._cvj
    alphaMode: number | undefined;

    // 831 obf: bootstrap.rz.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_226();
            this.textureSize = arg4.method_226();
            this.method_750 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_750 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 831 obf: bootstrap.rz._xie
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 831 obf: bootstrap.rz._gbx
    method_780(arg0: {
        method_212: (arg0: number | undefined) => void;
        method_210: (arg0: number | undefined) => void;
        method_214: (arg0: number | undefined) => void;
    }): void {
        arg0.method_212(this.textureId);
        arg0.method_212(this.textureSize);
        arg0.method_210(this.method_750 ? 1 : 0);
        arg0.method_210(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_214(-1);
        } else {
            arg0.method_214(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
