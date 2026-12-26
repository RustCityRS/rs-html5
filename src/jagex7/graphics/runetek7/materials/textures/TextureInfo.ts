import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _fvq = serializeToPacket

// 780 obf: bootstrap.ur
export class TextureInfo {
    // 780 obf: bootstrap.ur._vrb
    atlasSlotID: number | undefined;
    // 780 obf: bootstrap.ur._vrd
    readonly textureId: number | undefined;
    // 780 obf: bootstrap.ur._boy
    textureSize: number | undefined;
    // 780 obf: bootstrap.ur._kto
    readonly method_761: boolean | undefined;
    // 780 obf: bootstrap.ur._ctl
    alphaMode: number | undefined;

    // 780 obf: bootstrap.ur.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_69();
            this.textureSize = arg4.method_69();
            this.method_761 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_761 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 780 obf: bootstrap.ur._vrf
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 780 obf: bootstrap.ur._fvq
    method_764(arg0: {
        method_288: (arg0: number | undefined) => void;
        method_286: (arg0: number | undefined) => void;
        method_290: (arg0: number | undefined) => void;
    }): void {
        arg0.method_288(this.textureId);
        arg0.method_288(this.textureSize);
        arg0.method_286(this.method_761 ? 1 : 0);
        arg0.method_286(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_290(-1);
        } else {
            arg0.method_290(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
