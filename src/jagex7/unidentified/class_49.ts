// 855 obf: bootstrap.bve
export class class_49 {
    // 855 obf: bootstrap.bve._he
    readonly myID: unknown;
    // 855 obf: bootstrap.bve._hgs
    textureID: number;
    // 855 obf: bootstrap.bve._nqc
    readonly field_616: number;
    // 855 obf: bootstrap.bve._nqe
    readonly field_617: number;
    // 855 obf: bootstrap.bve._dbc
    readonly blendMode: number;
    // 855 obf: bootstrap.bve._nqf
    readonly field_618: number;
    // 855 obf: bootstrap.bve._nqg
    readonly field_619: boolean;
    // 855 obf: bootstrap.bve._ikf
    readonly field_620: boolean;

    // 855 obf: bootstrap.bve.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID?: number;
        // 855 obf: bootstrap._hgs
        textureID?: number;
        // 855 obf: bootstrap._nqc
        field_616?: number;
        // 855 obf: bootstrap._nqe
        field_617?: number;
        // 855 obf: bootstrap._dbc
        blendMode?: number;
        // 855 obf: bootstrap._nqf
        field_618?: number;
        // 855 obf: bootstrap._nqg
        field_619?: boolean;
        // 855 obf: bootstrap._ikf
        field_620?: boolean;
        // 855 obf: bootstrap._jys
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_616: number;
            field_617: number;
            blendMode: number;
            field_618: number;
            field_619: boolean;
            field_620: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_616 === undefined || arg0.field_617 === undefined || arg0.blendMode === undefined || arg0.field_618 === undefined || arg0.field_619 === undefined || arg0.field_620 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1350 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_616 = arg0.serializedModel.field_616;
                this.field_617 = arg0.serializedModel.field_617;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_618 = arg0.serializedModel.field_618;
                this.field_619 = arg0.serializedModel.field_619;
                this.field_620 = arg0.serializedModel.field_620;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_616 = arg0.field_616;
            this.field_617 = arg0.field_617;
            this.blendMode = arg0.blendMode;
            this.field_618 = arg0.field_618;
            this.field_619 = arg0.field_619;
            this.field_620 = arg0.field_620;
        }
    }

    // 855 obf: bootstrap.bve._hm
    method_358(): unknown {
        return this.myID;
    }

    // 855 obf: bootstrap.bve._hgk
    method_359(): number {
        return this.textureID;
    }

    // 855 obf: bootstrap.bve._nqh
    method_360(): number {
        return this.field_616;
    }

    // 855 obf: bootstrap.bve._nqj
    method_361(): number {
        return this.field_617;
    }

    // 855 obf: bootstrap.bve._ddi
    method_51(): number {
        return this.blendMode;
    }

    // 855 obf: bootstrap.bve._nql
    method_362(): number {
        return this.field_618;
    }

    // 855 obf: bootstrap.bve._nqn
    method_363(): boolean {
        return this.field_620;
    }

    // 855 obf: bootstrap.bve._bcq
    serialize(): {
        myID: unknown;
        textureID: number;
        field_616: number;
        field_617: number;
        blendMode: number;
        field_618: number;
        field_619: boolean;
        field_620: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_616: this.field_616,
            field_617: this.field_617,
            blendMode: this.blendMode,
            field_618: this.field_618,
            field_619: this.field_619,
            field_620: this.field_620
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
