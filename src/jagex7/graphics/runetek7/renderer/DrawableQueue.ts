import { DrawableList } from './DrawableList';
// 855 obf: bootstrap.bxy.a

// 855 obf: bootstrap.bxy.b
const field_6765 = {
    // 855 obf: bootstrap.bxy._blq
    field_45: 0,
    // 855 obf: bootstrap.bxy._blr
    field_4028: 1,
    // 855 obf: bootstrap.bxy._blt
    field_4029: 2,
    // 855 obf: bootstrap.bxy._blu
    field_998: 3
};
// 855 obf: bootstrap.bxy
export class DrawableQueue {
    // 855 obf: bootstrap.bxy._blv
    private field_4030: boolean;
    // 855 obf: bootstrap.bxy._blw
    private readonly field_4031: { state: boolean[]; drawCount: number };
    // 855 obf: bootstrap.bxy.drawArrays
    readonly drawArrays: DrawableList[];
    // 855 obf: bootstrap.bxy._blz
    readonly opaqueDrawList: DrawableList;
    // 855 obf: bootstrap.bxy._bma
    readonly alphaFirstDrawList: DrawableList;
    // 855 obf: bootstrap.bxy._bmb
    readonly alphaLastDrawList: DrawableList;
    // 855 obf: bootstrap.bxy._bmc
    private readonly opaqueSortCalls: number;
    // 855 obf: bootstrap.bxy._bmd
    private readonly alphaFirstSortCalls: number;
    // 855 obf: bootstrap.bxy._bme
    private readonly alphaLastSortCalls: number;

    // 855 obf: bootstrap.bxy.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_4030 = false;
        this.field_4031 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_4031.state[0] = true;
        this.field_4031.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_6765.field_998);
        this.drawArrays[field_6765.field_45] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_6765.field_4028] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_6765.field_4029] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 855 obf: bootstrap.bxy._bmg
    method_3925(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_4030 = false;
        } else {
            this.field_4030 = arg0;
        }
        this.field_4031.state[0] = true;
        this.field_4031.drawCount = 1;
    }

    // 855 obf: bootstrap.bxy._bmi
    method_3926(arg0: boolean): void {
        this.field_4030 = arg0;
    }

    // 855 obf: bootstrap.bxy._bmk
    isDrawGathering(): boolean {
        return this.field_4030 && this.field_4031.state[this.field_4031.drawCount - 1];
    }

    // 855 obf: bootstrap.bxy._bmm
    setDrawGathering(arg0: boolean): void {
        this.field_4031.state[this.field_4031.drawCount] = arg0 && this.field_4031.state[this.field_4031.drawCount - 1];
        this.field_4031.drawCount++;
    }

    // 855 obf: bootstrap.bxy._bmo
    decreaseDrawCount(): void {
        --this.field_4031.drawCount;
    }

    // 855 obf: bootstrap.bxy._bmq
    method_3927(): void {
        for (let var1 = 0; var1 < field_6765.field_998; ++var1) {
            this.drawArrays[var1].method_380();
        }
    }

    // 855 obf: bootstrap.bxy._bms
    getDrawArrays(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 855 obf: bootstrap.bxy._bmu
    method_3928(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_6765.field_45].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_6765.field_4028].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_6765.field_4029].drawCount + ' ';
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

    // 855 obf: bootstrap.bxy._bmv
    static readonly field_4027: { field_45: number; field_4028: number; field_4029: number; field_998: number } = field_6765;
}
