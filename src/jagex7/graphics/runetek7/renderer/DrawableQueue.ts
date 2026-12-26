import { DrawableList } from './DrawableList';
// 789 obf: bootstrap.bwa.a

// 789 obf: bootstrap.bwa.c
const field_6302 = {
    // 789 obf: bootstrap.bwa._blk
    field_194: 0,
    // 789 obf: bootstrap.bwa._blm
    field_3955: 1,
    // 789 obf: bootstrap.bwa._bln
    field_3956: 2,
    // 789 obf: bootstrap.bwa._blo
    field_1044: 3
};
// 789 obf: bootstrap.bwa
export class DrawableQueue {
    // 789 obf: bootstrap.bwa._blq
    private field_3957: boolean;
    // 789 obf: bootstrap.bwa._blr
    private readonly field_3958: { state: boolean[]; drawCount: number };
    // 789 obf: bootstrap.bwa.drawArrays
    readonly drawArrays: DrawableList[];
    // 789 obf: bootstrap.bwa._blu
    readonly opaqueDrawList: DrawableList;
    // 789 obf: bootstrap.bwa._blv
    readonly alphaFirstDrawList: DrawableList;
    // 789 obf: bootstrap.bwa._blx
    readonly alphaLastDrawList: DrawableList;
    // 789 obf: bootstrap.bwa._blz
    private readonly opaqueSortCalls: number;
    // 789 obf: bootstrap.bwa._bmb
    private readonly alphaFirstSortCalls: number;
    // 789 obf: bootstrap.bwa._bmd
    private readonly alphaLastSortCalls: number;

    // 789 obf: bootstrap.bwa.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_3957 = false;
        this.field_3958 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_3958.state[0] = true;
        this.field_3958.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_6302.field_1044);
        this.drawArrays[field_6302.field_194] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_6302.field_3955] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_6302.field_3956] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 789 obf: bootstrap.bwa._bmf
    method_3118(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_3957 = false;
        } else {
            this.field_3957 = arg0;
        }
        this.field_3958.state[0] = true;
        this.field_3958.drawCount = 1;
    }

    // 789 obf: bootstrap.bwa._bmh
    method_3119(arg0: boolean): void {
        this.field_3957 = arg0;
    }

    // 789 obf: bootstrap.bwa._bmi
    isDrawGathering(): boolean {
        return this.field_3957 && this.field_3958.state[this.field_3958.drawCount - 1];
    }

    // 789 obf: bootstrap.bwa._bmj
    setDrawGathering(arg0: boolean): void {
        this.field_3958.state[this.field_3958.drawCount] = arg0 && this.field_3958.state[this.field_3958.drawCount - 1];
        this.field_3958.drawCount++;
    }

    // 789 obf: bootstrap.bwa._bml
    decreaseDrawCount(): void {
        --this.field_3958.drawCount;
    }

    // 789 obf: bootstrap.bwa._bmm
    method_3695(): void {
        for (let var1 = 0; var1 < field_6302.field_1044; ++var1) {
            this.drawArrays[var1].method_444();
        }
    }

    // 789 obf: bootstrap.bwa._bmo
    method_3120(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 789 obf: bootstrap.bwa._bmq
    method_3696(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_6302.field_194].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_6302.field_3955].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_6302.field_3956].drawCount + ' ';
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

    // 789 obf: bootstrap.bwa._bms
    static readonly field_3954: { field_194: number; field_3955: number; field_3956: number; field_1044: number } = field_6302;
}
