// 854 obf: f.ejw
export class BillboardType {
    // 854 obf: f.ejw._hh
    readonly myID: unknown;
    // 854 obf: f.ejw._hgg
    textureID: number;
    // 854 obf: f.ejw._nqc
    readonly field_7616: number;
    // 854 obf: f.ejw._nqd
    readonly field_7617: number;
    // 854 obf: f.ejw._dbe
    readonly blendMode: number;
    // 854 obf: f.ejw._nqf
    readonly field_7618: number;
    // 854 obf: f.ejw._nqg
    readonly field_7619: boolean;
    // 854 obf: f.ejw._ijs
    readonly field_7457: boolean;

    // 854 obf: f.ejw.<init>
    constructor(arg0: {
        // 854 obf: f._hh
        myID?: number;
        // 854 obf: f._hgg
        textureID?: number;
        // 854 obf: f._nqc
        field_7616?: number;
        // 854 obf: f._nqd
        field_7617?: number;
        // 854 obf: f._dbe
        blendMode?: number;
        // 854 obf: f._nqf
        field_7618?: number;
        // 854 obf: f._nqg
        field_7619?: boolean;
        // 854 obf: f._ijs
        field_7457?: boolean;
        // 854 obf: f._jyf
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7616: number;
            field_7617: number;
            blendMode: number;
            field_7618: number;
            field_7619: boolean;
            field_7457: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7616 === undefined || arg0.field_7617 === undefined || arg0.blendMode === undefined || arg0.field_7618 === undefined || arg0.field_7619 === undefined || arg0.field_7457 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7616 = arg0.serializedModel.field_7616;
                this.field_7617 = arg0.serializedModel.field_7617;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7618 = arg0.serializedModel.field_7618;
                this.field_7619 = arg0.serializedModel.field_7619;
                this.field_7457 = arg0.serializedModel.field_7457;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7616 = arg0.field_7616;
            this.field_7617 = arg0.field_7617;
            this.blendMode = arg0.blendMode;
            this.field_7618 = arg0.field_7618;
            this.field_7619 = arg0.field_7619;
            this.field_7457 = arg0.field_7457;
        }
    }

    // 854 obf: f.ejw._ih
    method_5532(): unknown {
        return this.myID;
    }

    // 854 obf: f.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 854 obf: f.ejw._cyi
    method_5822(): number {
        return this.field_7616;
    }

    // 854 obf: f.ejw._cyj
    method_5823(): number {
        return this.field_7617;
    }

    // 854 obf: f.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: f.ejw._cyn
    method_5824(): number {
        return this.field_7618;
    }

    // 854 obf: f.ejw._cyp
    method_5551(): boolean {
        return this.field_7457;
    }

    // 854 obf: f.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7616: number;
        field_7617: number;
        blendMode: number;
        field_7618: number;
        field_7619: boolean;
        field_7457: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7616: this.field_7616,
            field_7617: this.field_7617,
            blendMode: this.blendMode,
            field_7618: this.field_7618,
            field_7619: this.field_7619,
            field_7457: this.field_7457
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
