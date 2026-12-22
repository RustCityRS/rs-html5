// 858 f.ejw, g.flq, bootstrap.brm (module 160)
export class BillboardType {
    textureID: number = -1;
    member1676: number = 64;
    member1677: number = 64;
    blendMode: number = 2;
    member1678: number = 1;
    member1679: boolean = false;
    member654: boolean = false;
    declare myID: any;
    constructor(b) {
        if (
            b.myID !== undefined &&
            b.textureID !== undefined &&
            b.member1676 !== undefined &&
            b.member1677 !== undefined &&
            b.blendMode !== undefined &&
            b.member1678 !== undefined &&
            b.member1679 !== undefined &&
            b.member654 !== undefined
        ) {
            this.myID = b.myID;
            this.textureID = b.textureID;
            this.member1676 = b.member1676;
            this.member1677 = b.member1677;
            this.blendMode = b.blendMode;
            this.member1678 = b.member1678;
            this.member1679 = b.member1679;
            this.member654 = b.member654;
        } else if (b.member680 !== undefined) {
            this.myID = b.member680.myID;
            this.textureID = b.member680.textureID;
            this.member1676 = b.member680.member1676;
            this.member1677 = b.member680.member1677;
            this.blendMode = b.member680.blendMode;
            this.member1678 = b.member680.member1678;
            this.member1679 = b.member680.member1679;
            this.member654 = b.member680.member654;
        } else {
            throw new Error('1423 ');
        }
    }
    member682() {
        return this.myID;
    }
    getMaterialID() {
        return this.textureID;
    }
    member1680() {
        return this.member1676;
    }
    member1681() {
        return this.member1677;
    }
    getBlendMode() {
        return this.blendMode;
    }
    member1682() {
        return this.member1678;
    }
    member702() {
        return this.member654;
    }
    serialize() {
        return {
            myID: this.myID,
            textureID: this.textureID,
            member1676: this.member1676,
            member1677: this.member1677,
            blendMode: this.blendMode,
            member1678: this.member1678,
            member1679: this.member1679,
            member654: this.member654
        };
    }
}
