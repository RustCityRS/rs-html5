import { DrawableList } from './DrawableList';
// 858 obf: bootstrap.beb.a

// 858 obf: bootstrap.beb.c
const field_4143 = {
    // 858 obf: bootstrap.beb._bmm
    OPAQUE: 0,
    // 858 obf: bootstrap.beb._bmn
    ALPHA_FIRST: 1,
    // 858 obf: bootstrap.beb._bmp
    ALPHA_LAST: 2,
    // 858 obf: bootstrap.beb._bms
    ENUM_SIZE: 3
};
// 858 obf: bootstrap.beb
export class DrawableQueue {
    // 858 obf: bootstrap.beb._bmu
    private field_1774: boolean;
    // 858 obf: bootstrap.beb._bmw
    private readonly field_1775: { state: boolean[]; drawCount: number };
    // 858 obf: bootstrap.beb.drawArrays
    readonly drawArrays: DrawableList[];
    // 858 obf: bootstrap.beb._bmz
    readonly opaqueDrawList: DrawableList;
    // 858 obf: bootstrap.beb._bnb
    readonly alphaFirstDrawList: DrawableList;
    // 858 obf: bootstrap.beb._bnd
    readonly alphaLastDrawList: DrawableList;
    // 858 obf: bootstrap.beb._bnf
    private readonly opaqueSortCalls: number;
    // 858 obf: bootstrap.beb._bng
    private readonly alphaFirstSortCalls: number;
    // 858 obf: bootstrap.beb._bnh
    private readonly alphaLastSortCalls: number;

    // 858 obf: bootstrap.beb.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_1774 = false;
        this.field_1775 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_1775.state[0] = true;
        this.field_1775.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_4143.ENUM_SIZE);
        this.drawArrays[field_4143.OPAQUE] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_4143.ALPHA_FIRST] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_4143.ALPHA_LAST] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 858 obf: bootstrap.beb._bnj
    method_2025(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_1774 = false;
        } else {
            this.field_1774 = arg0;
        }
        this.field_1775.state[0] = true;
        this.field_1775.drawCount = 1;
    }

    // 858 obf: bootstrap.beb._bnl
    method_2026(arg0: boolean): void {
        this.field_1774 = arg0;
    }

    // 858 obf: bootstrap.beb._bnm
    isDrawGathering(): boolean {
        return this.field_1774 && this.field_1775.state[this.field_1775.drawCount - 1];
    }

    // 858 obf: bootstrap.beb._bnn
    setDrawGathering(arg0: boolean): void {
        this.field_1775.state[this.field_1775.drawCount] = arg0 && this.field_1775.state[this.field_1775.drawCount - 1];
        this.field_1775.drawCount++;
    }

    // 858 obf: bootstrap.beb._bno
    decreaseDrawCount(): void {
        --this.field_1775.drawCount;
    }

    // 858 obf: bootstrap.beb._bnp
    clearAllGroups(): void {
        for (let var1 = 0; var1 < field_4143.ENUM_SIZE; ++var1) {
            this.drawArrays[var1].reset();
        }
    }

    // 858 obf: bootstrap.beb._bnq
    getDrawArrays(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 858 obf: bootstrap.beb._bnr
    method_2027(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_4143.OPAQUE].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_4143.ALPHA_FIRST].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_4143.ALPHA_LAST].drawCount + ' ';
        var1 += '[opaque sort calls: ' + this.opaqueSortCalls + ' ';
        var1 += 'alpha first sort calls: ' + this.alphaFirstSortCalls + ' ';
        var1 += 'alpha last sort calls: ' + this.alphaLastSortCalls + '] ';
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 858 obf: bootstrap.beb._bns
    static readonly DrawableGroup: { OPAQUE: number; ALPHA_FIRST: number; ALPHA_LAST: number; ENUM_SIZE: number } = field_4143;
}
