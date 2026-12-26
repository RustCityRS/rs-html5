import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _fzm = serializeToPacket

// 855 obf: bootstrap.bru
export class TextureInfo {
    // 855 obf: bootstrap.bru._xmj
    atlasSlotID: number | undefined;
    // 855 obf: bootstrap.bru._xml
    readonly textureId: number | undefined;
    // 855 obf: bootstrap.bru._boy
    textureSize: number | undefined;
    // 855 obf: bootstrap.bru._lgs
    readonly method_72: boolean | undefined;
    // 855 obf: bootstrap.bru._cut
    alphaMode: number | undefined;

    // 855 obf: bootstrap.bru.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_142();
            this.textureSize = arg4.method_142();
            this.method_72 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_72 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 855 obf: bootstrap.bru._xmn
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 855 obf: bootstrap.bru._fzm
    method_201(arg0: {
        method_178: (arg0: number | undefined) => void;
        method_179: (arg0: number | undefined) => void;
        method_188: (arg0: number | undefined) => void;
    }): void {
        arg0.method_178(this.textureId);
        arg0.method_178(this.textureSize);
        arg0.method_179(this.method_72 ? 1 : 0);
        arg0.method_179(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_188(-1);
        } else {
            arg0.method_188(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
