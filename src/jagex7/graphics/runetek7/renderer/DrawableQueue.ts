import { DrawableList } from './DrawableList';
// 780 obf: bootstrap.box.b

// 780 obf: bootstrap.box.a
const field_6358 = {
    // 780 obf: bootstrap.box._blt
    field_923: 0,
    // 780 obf: bootstrap.box._blu
    field_3933: 1,
    // 780 obf: bootstrap.box._blv
    field_3934: 2,
    // 780 obf: bootstrap.box._blw
    field_566: 3
};
// 780 obf: bootstrap.box
export class DrawableQueue {
    // 780 obf: bootstrap.box._bly
    private field_3935: boolean;
    // 780 obf: bootstrap.box._bma
    private readonly field_3936: { state: boolean[]; drawCount: number };
    // 780 obf: bootstrap.box.drawArrays
    readonly drawArrays: DrawableList[];
    // 780 obf: bootstrap.box._bmd
    readonly opaqueDrawList: DrawableList;
    // 780 obf: bootstrap.box._bmf
    readonly alphaFirstDrawList: DrawableList;
    // 780 obf: bootstrap.box._bmh
    readonly alphaLastDrawList: DrawableList;
    // 780 obf: bootstrap.box._bmi
    private readonly opaqueSortCalls: number;
    // 780 obf: bootstrap.box._bmk
    private readonly alphaFirstSortCalls: number;
    // 780 obf: bootstrap.box._bml
    private readonly alphaLastSortCalls: number;

    // 780 obf: bootstrap.box.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_3935 = false;
        this.field_3936 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_3936.state[0] = true;
        this.field_3936.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_6358.field_566);
        this.drawArrays[field_6358.field_923] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_6358.field_3933] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_6358.field_3934] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 780 obf: bootstrap.box._bmn
    method_3720(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_3935 = false;
        } else {
            this.field_3935 = arg0;
        }
        this.field_3936.state[0] = true;
        this.field_3936.drawCount = 1;
    }

    // 780 obf: bootstrap.box._bmo
    method_3721(arg0: boolean): void {
        this.field_3935 = arg0;
    }

    // 780 obf: bootstrap.box._bmq
    isDrawGathering(): boolean {
        return this.field_3935 && this.field_3936.state[this.field_3936.drawCount - 1];
    }

    // 780 obf: bootstrap.box._bms
    setDrawGathering(arg0: boolean): void {
        this.field_3936.state[this.field_3936.drawCount] = arg0 && this.field_3936.state[this.field_3936.drawCount - 1];
        this.field_3936.drawCount++;
    }

    // 780 obf: bootstrap.box._bmu
    decreaseDrawCount(): void {
        --this.field_3936.drawCount;
    }

    // 780 obf: bootstrap.box._bmw
    method_3722(): void {
        for (let var1 = 0; var1 < field_6358.field_566; ++var1) {
            this.drawArrays[var1].method_179();
        }
    }

    // 780 obf: bootstrap.box._bmy
    method_3723(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 780 obf: bootstrap.box._bna
    method_3724(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_6358.field_923].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_6358.field_3933].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_6358.field_3934].drawCount + ' ';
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

    // 780 obf: bootstrap.box._bnc
    static readonly field_3932: { field_923: number; field_3933: number; field_3934: number; field_566: number } = field_6358;
}
