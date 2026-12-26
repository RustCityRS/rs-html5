import type { Packet } from '../../../../bytepacking/Packet';

// 822 obf: e.dvb
export class TextureInfo {
    // 822 obf: e.dvb._wxl
    atlasSlotID: number | undefined;
    // 822 obf: e.dvb._wxm
    readonly textureId: number | undefined;
    // 822 obf: e.dvb._box
    textureSize: number | undefined;
    // 822 obf: e.dvb._lbu
    readonly method_5748: boolean | undefined;
    // 822 obf: e.dvb._cuw
    readonly alphaMode: number | undefined;

    // 822 obf: e.dvb.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.g2();
            this.textureSize = arg4.g2();
            this.method_5748 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_5748 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 822 obf: e.dvb._saz
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 822 obf: e.dvb._dsf
    serializeToPacket(arg0: {
        p2: (arg0: number | undefined) => void;
        p1: (arg0: number | undefined) => void;
        p4: (arg0: number | undefined) => void;
    }): void {
        arg0.p2(this.textureId);
        arg0.p2(this.textureSize);
        arg0.p1(this.method_5748 ? 1 : 0);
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
