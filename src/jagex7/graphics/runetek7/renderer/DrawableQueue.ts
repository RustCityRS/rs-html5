import { DrawableList } from './DrawableList';
// 831 obf: bootstrap.bsr.b

// 831 obf: bootstrap.bsr.a
const field_6056 = {
    // 831 obf: bootstrap.bsr._bmt
    field_1159: 0,
    // 831 obf: bootstrap.bsr._bmv
    field_3366: 1,
    // 831 obf: bootstrap.bsr._bmw
    field_3367: 2,
    // 831 obf: bootstrap.bsr._bmy
    field_1126: 3
};
// 831 obf: bootstrap.bsr
export class DrawableQueue {
    // 831 obf: bootstrap.bsr._bmz
    private field_3368: boolean;
    // 831 obf: bootstrap.bsr._bnb
    private readonly field_3369: { state: boolean[]; drawCount: number };
    // 831 obf: bootstrap.bsr.drawArrays
    readonly drawArrays: DrawableList[];
    // 831 obf: bootstrap.bsr._bne
    readonly opaqueDrawList: DrawableList;
    // 831 obf: bootstrap.bsr._bng
    readonly alphaFirstDrawList: DrawableList;
    // 831 obf: bootstrap.bsr._bni
    readonly alphaLastDrawList: DrawableList;
    // 831 obf: bootstrap.bsr._bnk
    private readonly opaqueSortCalls: number;
    // 831 obf: bootstrap.bsr._bnl
    private readonly alphaFirstSortCalls: number;
    // 831 obf: bootstrap.bsr._bnn
    private readonly alphaLastSortCalls: number;

    // 831 obf: bootstrap.bsr.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_3368 = false;
        this.field_3369 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_3369.state[0] = true;
        this.field_3369.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_6056.field_1126);
        this.drawArrays[field_6056.field_1159] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_6056.field_3366] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_6056.field_3367] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 831 obf: bootstrap.bsr._bno
    method_2798(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_3368 = false;
        } else {
            this.field_3368 = arg0;
        }
        this.field_3369.state[0] = true;
        this.field_3369.drawCount = 1;
    }

    // 831 obf: bootstrap.bsr._bnp
    method_2799(arg0: boolean): void {
        this.field_3368 = arg0;
    }

    // 831 obf: bootstrap.bsr._bnq
    isDrawGathering(): boolean {
        return this.field_3368 && this.field_3369.state[this.field_3369.drawCount - 1];
    }

    // 831 obf: bootstrap.bsr._bnr
    setDrawGathering(arg0: boolean): void {
        this.field_3369.state[this.field_3369.drawCount] = arg0 && this.field_3369.state[this.field_3369.drawCount - 1];
        this.field_3369.drawCount++;
    }

    // 831 obf: bootstrap.bsr._bns
    decreaseDrawCount(): void {
        --this.field_3369.drawCount;
    }

    // 831 obf: bootstrap.bsr._bnu
    method_2800(): void {
        for (let var1 = 0; var1 < field_6056.field_1126; ++var1) {
            this.drawArrays[var1].method_154();
        }
    }

    // 831 obf: bootstrap.bsr._bnv
    method_2801(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 831 obf: bootstrap.bsr._bnw
    method_2802(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_6056.field_1159].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_6056.field_3366].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_6056.field_3367].drawCount + ' ';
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

    // 831 obf: bootstrap.bsr._bny
    static readonly field_3365: { field_1159: number; field_3366: number; field_3367: number; field_1126: number } = field_6056;
}
