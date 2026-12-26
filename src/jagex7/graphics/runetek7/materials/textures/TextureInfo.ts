import type { Packet } from '../../../../bytepacking/Packet';
// Candidate method: _gay = serializeToPacket

// 822 obf: bootstrap.bkg
export class TextureInfo {
    // 822 obf: bootstrap.bkg._wxl
    atlasSlotID: number | undefined;
    // 822 obf: bootstrap.bkg._wxm
    readonly textureId: number | undefined;
    // 822 obf: bootstrap.bkg._box
    textureSize: number | undefined;
    // 822 obf: bootstrap.bkg._lbu
    readonly method_112: boolean | undefined;
    // 822 obf: bootstrap.bkg._cuw
    alphaMode: number | undefined;

    // 822 obf: bootstrap.bkg.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.method_116();
            this.textureSize = arg4.method_116();
            this.method_112 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_112 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 822 obf: bootstrap.bkg._wxo
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 822 obf: bootstrap.bkg._gay
    method_117(arg0: {
        method_118: (arg0: number | undefined) => void;
        method_119: (arg0: number | undefined) => void;
        method_120: (arg0: number | undefined) => void;
    }): void {
        arg0.method_118(this.textureId);
        arg0.method_118(this.textureSize);
        arg0.method_119(this.method_112 ? 1 : 0);
        arg0.method_119(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.method_120(-1);
        } else {
            arg0.method_120(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
