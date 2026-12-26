import type { Packet } from '../../../../bytepacking/Packet';

// 789 obf: e.dvb
export class TextureInfo {
    // 789 obf: e.dvb._wfr
    atlasSlotID: number | undefined;
    // 789 obf: e.dvb._wfs
    readonly textureId: number | undefined;
    // 789 obf: e.dvb._bov
    textureSize: number | undefined;
    // 789 obf: e.dvb._kxl
    readonly method_5598: boolean | undefined;
    // 789 obf: e.dvb._cua
    readonly alphaMode: number | undefined;

    // 789 obf: e.dvb.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: Packet) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.g2();
            this.textureSize = arg4.g2();
            this.method_5598 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.textureSize = arg1;
            this.method_5598 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 789 obf: e.dvb._saz
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 789 obf: e.dvb._dsf
    serializeToPacket(arg0: {
        p2: (arg0: number | undefined) => void;
        p1: (arg0: number | undefined) => void;
        p4: (arg0: number | undefined) => void;
    }): void {
        arg0.p2(this.textureId);
        arg0.p2(this.textureSize);
        arg0.p1(this.method_5598 ? 1 : 0);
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
