import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
// 858 obf: g.fbu
export class TextureInfo {
    // 858 obf: g.fbu._sax
    atlasSlotID: number | undefined;
    // 858 obf: g.fbu._say
    readonly textureId: number | undefined;
    // 858 obf: g.fbu._cbg
    readonly field_6990: number | undefined;
    // 858 obf: g.fbu._rrg
    readonly method_5275: boolean | undefined;
    // 858 obf: g.fbu._dcd
    readonly alphaMode: number | undefined;

    // 858 obf: g.fbu.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: AssetTransferBuffer) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.g2();
            this.field_6990 = arg4.g2();
            this.method_5275 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.field_6990 = arg1;
            this.method_5275 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 858 obf: g.fbu._saz
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 858 obf: g.fbu._dsf
    serializeToPacket(arg0: {
        p2: (arg0: number | undefined) => void;
        p1: (arg0: number | undefined) => void;
        p4: (arg0: number | undefined) => void;
    }): void {
        arg0.p2(this.textureId);
        arg0.p2(this.field_6990);
        arg0.p1(this.method_5275 ? 1 : 0);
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
