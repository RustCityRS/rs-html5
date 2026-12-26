import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
// 855 obf: h.fbu
export class TextureInfo {
    // 855 obf: h.fbu._sax
    atlasSlotID: number | undefined;
    // 855 obf: h.fbu._say
    readonly textureId: number | undefined;
    // 855 obf: h.fbu._cbg
    readonly field_8706: number | undefined;
    // 855 obf: h.fbu._rrg
    readonly method_6463: boolean | undefined;
    // 855 obf: h.fbu._dcd
    readonly alphaMode: number | undefined;

    // 855 obf: h.fbu.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: AssetTransferBuffer) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.g2();
            this.field_8706 = arg4.g2();
            this.method_6463 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.field_8706 = arg1;
            this.method_6463 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 855 obf: h.fbu._saz
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 855 obf: h.fbu._dsf
    serializeToPacket(arg0: {
        p2: (arg0: number | undefined) => void;
        p1: (arg0: number | undefined) => void;
        p4: (arg0: number | undefined) => void;
    }): void {
        arg0.p2(this.textureId);
        arg0.p2(this.field_8706);
        arg0.p1(this.method_6463 ? 1 : 0);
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
