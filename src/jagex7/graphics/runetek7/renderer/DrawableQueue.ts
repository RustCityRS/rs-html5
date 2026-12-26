import { DrawableList } from './DrawableList';
// 783 obf: bootstrap.vc.b

// 783 obf: bootstrap.vc.a
const field_6191 = {
    // 783 obf: bootstrap.vc._blj
    field_935: 0,
    // 783 obf: bootstrap.vc._blk
    field_3752: 1,
    // 783 obf: bootstrap.vc._blm
    field_3753: 2,
    // 783 obf: bootstrap.vc._bln
    field_1369: 3
};
// 783 obf: bootstrap.vc
export class DrawableQueue {
    // 783 obf: bootstrap.vc._blp
    private field_3754: boolean;
    // 783 obf: bootstrap.vc._blr
    private readonly field_3755: { state: boolean[]; drawCount: number };
    // 783 obf: bootstrap.vc.drawArrays
    readonly drawArrays: DrawableList[];
    // 783 obf: bootstrap.vc._blv
    readonly opaqueDrawList: DrawableList;
    // 783 obf: bootstrap.vc._blw
    readonly alphaFirstDrawList: DrawableList;
    // 783 obf: bootstrap.vc._bly
    readonly alphaLastDrawList: DrawableList;
    // 783 obf: bootstrap.vc._blz
    private readonly opaqueSortCalls: number;
    // 783 obf: bootstrap.vc._bmb
    private readonly alphaFirstSortCalls: number;
    // 783 obf: bootstrap.vc._bmc
    private readonly alphaLastSortCalls: number;

    // 783 obf: bootstrap.vc.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_3754 = false;
        this.field_3755 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_3755.state[0] = true;
        this.field_3755.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_6191.field_1369);
        this.drawArrays[field_6191.field_935] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_6191.field_3752] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_6191.field_3753] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 783 obf: bootstrap.vc._bmd
    method_3633(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_3754 = false;
        } else {
            this.field_3754 = arg0;
        }
        this.field_3755.state[0] = true;
        this.field_3755.drawCount = 1;
    }

    // 783 obf: bootstrap.vc._bmf
    method_3634(arg0: boolean): void {
        this.field_3754 = arg0;
    }

    // 783 obf: bootstrap.vc._bmg
    isDrawGathering(): boolean {
        return this.field_3754 && this.field_3755.state[this.field_3755.drawCount - 1];
    }

    // 783 obf: bootstrap.vc._bmh
    setDrawGathering(arg0: boolean): void {
        this.field_3755.state[this.field_3755.drawCount] = arg0 && this.field_3755.state[this.field_3755.drawCount - 1];
        this.field_3755.drawCount++;
    }

    // 783 obf: bootstrap.vc._bmi
    decreaseDrawCount(): void {
        --this.field_3755.drawCount;
    }

    // 783 obf: bootstrap.vc._bmk
    method_3635(): void {
        for (let var1 = 0; var1 < field_6191.field_1369; ++var1) {
            this.drawArrays[var1].method_388();
        }
    }

    // 783 obf: bootstrap.vc._bmm
    method_3636(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 783 obf: bootstrap.vc._bmn
    method_3637(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_6191.field_935].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_6191.field_3752].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_6191.field_3753].drawCount + ' ';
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

    // 783 obf: bootstrap.vc._bmp
    static readonly field_3751: { field_935: number; field_3752: number; field_3753: number; field_1369: number } = field_6191;
}
