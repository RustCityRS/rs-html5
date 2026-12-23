// 858 f.ejw, g.flq, bootstrap.brm (module 160)
export interface BillboardData {
    myID: number;
    textureID: number;
    member1676: number;
    member1677: number;
    blendMode: number;
    member1678: number;
    member1679: boolean;
    member654: boolean;
}

export class BillboardType {
    readonly textureID: number;
    readonly member1676: number;
    readonly member1677: number;
    readonly blendMode: number;
    readonly member1678: number;
    readonly member1679: boolean;
    readonly member654: boolean;
    readonly myID: number;

    constructor(options: Partial<BillboardData> & { member680?: BillboardData }) {
        if (
            options.myID !== undefined &&
            options.textureID !== undefined &&
            options.member1676 !== undefined &&
            options.member1677 !== undefined &&
            options.blendMode !== undefined &&
            options.member1678 !== undefined &&
            options.member1679 !== undefined &&
            options.member654 !== undefined
        ) {
            this.myID = options.myID;
            this.textureID = options.textureID;
            this.member1676 = options.member1676;
            this.member1677 = options.member1677;
            this.blendMode = options.blendMode;
            this.member1678 = options.member1678;
            this.member1679 = options.member1679;
            this.member654 = options.member654;
        } else if (options.member680 !== undefined) {
            this.myID = options.member680.myID;
            this.textureID = options.member680.textureID;
            this.member1676 = options.member680.member1676;
            this.member1677 = options.member680.member1677;
            this.blendMode = options.member680.blendMode;
            this.member1678 = options.member680.member1678;
            this.member1679 = options.member680.member1679;
            this.member654 = options.member680.member654;
        } else {
            throw new Error('1423 ');
        }
    }

    getID() {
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

    hidesFace() {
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
