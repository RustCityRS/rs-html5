import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _fzm = serializeToPacket

// 854 obf: bootstrap.bjt
export class TextureInfo {
    // 854 obf: bootstrap.bjt._xmd
    atlasSlotID: number | undefined;
    // 854 obf: bootstrap.bjt._xmf
    readonly textureId: number | undefined;
    // 854 obf: bootstrap.bjt._bpf
    textureSize: number | undefined;
    // 854 obf: bootstrap.bjt._lgl
    readonly method_405: boolean | undefined;
    // 854 obf: bootstrap.bjt._cvg
    alphaMode: number | undefined;

    // 854 obf: bootstrap.bjt.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_112();
            this.textureSize = arg4.method_112();
            this.method_405 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_405 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 854 obf: bootstrap.bjt._xmg
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 854 obf: bootstrap.bjt._fzm
    method_63(arg0: {
        method_151: (arg0: number | undefined) => void;
        method_149: (arg0: number | undefined) => void;
        method_153: (arg0: number | undefined) => void;
    }): void {
        arg0.method_151(this.textureId);
        arg0.method_151(this.textureSize);
        arg0.method_149(this.method_405 ? 1 : 0);
        arg0.method_149(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_153(-1);
        } else {
            arg0.method_153(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
