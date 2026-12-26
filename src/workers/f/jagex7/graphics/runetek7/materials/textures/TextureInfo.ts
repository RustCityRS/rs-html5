import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
// 789 obf: f.fbu
export class TextureInfo {
    // 789 obf: f.fbu._sax
    atlasSlotID: number | undefined;
    // 789 obf: f.fbu._say
    readonly textureId: number | undefined;
    // 789 obf: f.fbu._cbg
    readonly field_8506: number | undefined;
    // 789 obf: f.fbu._rrg
    readonly method_6319: boolean | undefined;
    // 789 obf: f.fbu._dcd
    readonly alphaMode: number | undefined;

    // 789 obf: f.fbu.<init>
    constructor(arg0?: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: AssetTransferBuffer) {
        this.atlasSlotID = undefined;
        if (arg4 !== undefined) {
            this.textureId = arg4.g2();
            this.field_8506 = arg4.g2();
            this.method_6319 = arg4.g1() === 1;
            this.alphaMode = arg4.g1();
            this.atlasSlotID = arg4.g4s();
        } else {
            this.textureId = arg0;
            this.field_8506 = arg1;
            this.method_6319 = arg2;
            this.alphaMode = arg3;
        }
    }

    // 789 obf: f.fbu._saz
    setAtlasSlotID(arg0: number): void {
        this.atlasSlotID = arg0;
    }

    // 789 obf: f.fbu._dsf
    serializeToPacket(arg0: {
        p2: (arg0: number | undefined) => void;
        p1: (arg0: number | undefined) => void;
        p4: (arg0: number | undefined) => void;
    }): void {
        arg0.p2(this.textureId);
        arg0.p2(this.field_8506);
        arg0.p1(this.method_6319 ? 1 : 0);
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
