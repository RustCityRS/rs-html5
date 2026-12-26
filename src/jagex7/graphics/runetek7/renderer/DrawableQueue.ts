import { DrawableList } from './DrawableList';
// 822 obf: bootstrap.bdc.b

// 822 obf: bootstrap.bdc.a
const field_6320 = {
    // 822 obf: bootstrap.bdc._blx
    field_57: 0,
    // 822 obf: bootstrap.bdc._bly
    field_3587: 1,
    // 822 obf: bootstrap.bdc._blz
    field_3588: 2,
    // 822 obf: bootstrap.bdc._bma
    field_708: 3
};
// 822 obf: bootstrap.bdc
export class DrawableQueue {
    // 822 obf: bootstrap.bdc._bmb
    private field_3589: boolean;
    // 822 obf: bootstrap.bdc._bmc
    private readonly field_3590: { state: boolean[]; drawCount: number };
    // 822 obf: bootstrap.bdc.drawArrays
    readonly drawArrays: DrawableList[];
    // 822 obf: bootstrap.bdc._bme
    readonly opaqueDrawList: DrawableList;
    // 822 obf: bootstrap.bdc._bmf
    readonly alphaFirstDrawList: DrawableList;
    // 822 obf: bootstrap.bdc._bmh
    readonly alphaLastDrawList: DrawableList;
    // 822 obf: bootstrap.bdc._bmi
    private readonly opaqueSortCalls: number;
    // 822 obf: bootstrap.bdc._bmk
    private readonly alphaFirstSortCalls: number;
    // 822 obf: bootstrap.bdc._bmm
    private readonly alphaLastSortCalls: number;

    // 822 obf: bootstrap.bdc.<init>
    constructor(arg0: number, arg1: number, arg2: number) {
        this.field_3589 = false;
        this.field_3590 = {
            state: Array<boolean>(20),
            drawCount: 0
        };
        this.field_3590.state[0] = true;
        this.field_3590.drawCount = 1;
        this.drawArrays = Array<DrawableList>(field_6320.field_708);
        this.drawArrays[field_6320.field_57] = this.opaqueDrawList = new DrawableList(arg0);
        this.drawArrays[field_6320.field_3587] = this.alphaFirstDrawList = new DrawableList(arg1);
        this.drawArrays[field_6320.field_3588] = this.alphaLastDrawList = new DrawableList(arg2);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    // 822 obf: bootstrap.bdc._bmn
    method_3491(arg0?: boolean): void {
        if (arg0 === undefined) {
            this.field_3589 = false;
        } else {
            this.field_3589 = arg0;
        }
        this.field_3590.state[0] = true;
        this.field_3590.drawCount = 1;
    }

    // 822 obf: bootstrap.bdc._bmo
    method_3492(arg0: boolean): void {
        this.field_3589 = arg0;
    }

    // 822 obf: bootstrap.bdc._bmq
    isDrawGathering(): boolean {
        return this.field_3589 && this.field_3590.state[this.field_3590.drawCount - 1];
    }

    // 822 obf: bootstrap.bdc._bms
    setDrawGathering(arg0: boolean): void {
        this.field_3590.state[this.field_3590.drawCount] = arg0 && this.field_3590.state[this.field_3590.drawCount - 1];
        this.field_3590.drawCount++;
    }

    // 822 obf: bootstrap.bdc._bmt
    decreaseDrawCount(): void {
        --this.field_3590.drawCount;
    }

    // 822 obf: bootstrap.bdc._bmv
    method_3493(): void {
        for (let var1 = 0; var1 < field_6320.field_708; ++var1) {
            this.drawArrays[var1].method_33();
        }
    }

    // 822 obf: bootstrap.bdc._bmx
    getDrawArrays(arg0: number): DrawableList {
        return this.drawArrays[arg0];
    }

    // 822 obf: bootstrap.bdc._bmy
    method_3494(): string {
        let var1 = '';
        var1 += 'opaque: ' + this.drawArrays[field_6320.field_57].drawCount + ' ';
        var1 += 'alpha first: ' + this.drawArrays[field_6320.field_3587].drawCount + ' ';
        var1 += 'alpha last: ' + this.drawArrays[field_6320.field_3588].drawCount + ' ';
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

    // 822 obf: bootstrap.bdc._bmz
    static readonly field_3586: { field_57: number; field_3587: number; field_3588: number; field_708: number } = field_6320;
}
