import { DrawableList } from './DrawableList';
// 854 obf: bootstrap.brc.b

// 854 obf: bootstrap.brc.a
const field_5816 = {
    // 854 obf: bootstrap.brc._blv
    field_495: 0,
    // 854 obf: bootstrap.brc._blx
    field_2673: 1,
    // 854 obf: bootstrap.brc._blz
    field_2674: 2,
    // 854 obf: bootstrap.brc._bma
    field_909: 3
};
// 854 obf: bootstrap.brc
export class DrawableQueue {
    // 854 obf: bootstrap.brc._bmb
    private field_2675: boolean;
    // 854 obf: bootstrap.brc._bmd
    private readonly field_2676: { state: boolean[]; drawCount: number };
    // 854 obf: bootstrap.brc.drawArrays
    readonly drawArrays: DrawableList[];
    // 854 obf: bootstrap.brc._bmf
    readonly opaqueDrawList: DrawableList;
    // 854 obf: bootstrap.brc._bmg
    readonly alphaFirstDrawList: DrawableList;
    // 854 obf: bootstrap.brc._bmi
    readonly alphaLastDrawList: DrawableList;
    // 854 obf: bootstrap.brc._bmk
    private readonly opaqueSortCalls: number;
    // 854 obf: bootstrap.brc._bmm
    private readonly alphaFirstSortCalls: number;
    // 854 obf: bootstrap.brc._bmo
    private readonly alphaLastSortCalls: number;

    // 854 obf: bootstrap.brc.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_2675 = false;
        this.field_2676 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_2676.state[0] = true;
        this.field_2676.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_5816.field_909);
        this.drawArrays[field_5816.field_495] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_5816.field_2673] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_5816.field_2674] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 854 obf: bootstrap.brc._bmq
    method_2182(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_2675 = false;
        } else {
            this.field_2675 = arg0;
        }
        this.field_2676.state[0] = true;
        this.field_2676.drawCount = 1;
    }

    // 854 obf: bootstrap.brc._bmt
    method_2183(arg0: boolean): void {
        this.field_2675 = arg0;
    }

    // 854 obf: bootstrap.brc._bmv
    isDrawGathering(): boolean {
        return this.field_2675 && this.field_2676.state[this.field_2676.drawCount - 1];
    }

    // 854 obf: bootstrap.brc._bmw
    setDrawGathering(arg0: boolean): void {
        this.field_2676.state[this.field_2676.drawCount] = arg0 && this.field_2676.state[this.field_2676.drawCount - 1];
        this.field_2676.drawCount++;
    }

    // 854 obf: bootstrap.brc._bmy
    decreaseDrawCount(): void {
        --this.field_2676.drawCount;
    }

    // 854 obf: bootstrap.brc._bna
    method_2189(): void {
        for (let var1 = 0; var1 < field_5816.field_909; ++var1) {
            this.drawArrays[var1].method_64();
        }
    }

    // 854 obf: bootstrap.brc._bnc
    method_2184(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 854 obf: bootstrap.brc._bne
    method_2190(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_5816.field_495].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_5816.field_2673].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_5816.field_2674].drawCount + ' ';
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

    // 854 obf: bootstrap.brc._bng
    static readonly field_2672: { field_495: number; field_2673: number; field_2674: number; field_909: number } = field_5816;
}
