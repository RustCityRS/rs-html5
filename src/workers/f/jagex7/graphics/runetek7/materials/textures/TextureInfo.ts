import type { Packet } from '../../../../bytepacking/Packet';

// 855 obf: f.dvb
export class TextureInfo {
    // 855 obf: f.dvb._xmj
    atlasSlotID: number | undefined;
    // 855 obf: f.dvb._xml
    readonly textureId: number | undefined;
    // 855 obf: f.dvb._boy
    textureSize: number | undefined;
    // 855 obf: f.dvb._lgs
    readonly method_5745: boolean | undefined;
    // 855 obf: f.dvb._cut
    readonly alphaMode: number | undefined;

    // 855 obf: f.dvb.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.g2();
            this.textureSize = arg4.g2();
            this.method_5745 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_5745 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 855 obf: f.dvb._saz
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 855 obf: f.dvb._dsf
    serializeToPacket(arg0: {
        p2: (arg0: number | undefined) => void;
        p1: (arg0: number | undefined) => void;
        p4: (arg0: number | undefined) => void;
    }): void {
        arg0.p2(this.textureId);
        arg0.p2(this.textureSize);
        arg0.p1(this.method_5745 ? 1 : 0);
        arg0.p1(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            arg0.p4(-1);
        } else {
            arg0.p4(this.atlasSlotID);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
