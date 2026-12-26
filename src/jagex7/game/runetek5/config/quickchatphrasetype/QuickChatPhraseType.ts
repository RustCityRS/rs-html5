import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 783 obf: bootstrap.bzc.a
const field_6269 = '...';

// 783 obf: bootstrap.bzc
export class QuickChatPhraseType {
    // 783 obf: bootstrap.bzc._hc
    readonly field_169: QuickChatPhraseTypeList;
    // 783 obf: bootstrap.bzc._ha
    readonly myID: number;
    // 783 obf: bootstrap.bzc.text
    text!: string[];
    // 783 obf: bootstrap.bzc._mvi
    field_3883!: Uint16Array;
    // 783 obf: bootstrap.bzc._mvj
    field_3884!: Uint16Array[];
    // 783 obf: bootstrap.bzc._mvh
    field_3885!: Uint16Array;
    // 783 obf: bootstrap.bzc._bwa
    field_3886: boolean;
    // 783 obf: bootstrap.bzc.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1434 ');
        }
        this.myID = arg0;
        this.field_169 = arg1;

        this.field_3886 = true;
    }

    // 783 obf: bootstrap.bzc._bev
    getID(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.bzc._erk
    method_1151(arg0: Packet): string {
        let var1 = '';
        if (this.field_3883 !== undefined) {
            for (let var2 = 0; var2 < this.field_3883.length; var2++) {
                var1 += this.text[var2];
                var1 += this.field_169.method_3752(
                    this.method_3483(var2),
                    this.field_3884[var2],
                    arg0.method_480(QuickChatDynamicCommand.method_3751(this.field_3883[var2])!.field_3868)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 783 obf: bootstrap.bzc._mux
    method_3753(): boolean {
        return this.field_3886;
    }

    // 783 obf: bootstrap.bzc._muz
    method_3472(): number {
        if (this.field_3883 === undefined) {
            return 0;
        }
        return this.field_3883.length;
    }

    // 783 obf: bootstrap.bzc._mvb
    method_3483(arg0: number): unknown {
        if (this.field_3883 === undefined || arg0 < 0 || arg0 >= this.field_3883.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_3751(this.field_3883[arg0]);
    }

    // 783 obf: bootstrap.bzc._mvc
    method_3484(arg0: number, arg1: number): number {
        if (this.field_3883 === undefined || arg0 < 0 || arg0 >= this.field_3883.length) {
            return -1;
        }
        if (this.field_3884 === undefined || arg1 < 0 || arg1 >= this.field_3884.length) {
            return -1;
        }
        return this.field_3884[arg0][arg1];
    }

    // 783 obf: bootstrap.bzc._mve
    method_3481(arg0: number): number {
        if (this.field_3885 === undefined || arg0 < 0 || arg0 >= this.field_3885.length) {
            return -1;
        }
        return this.field_3885[arg0];
    }

    // 783 obf: bootstrap.bzc._mvg
    method_3482(): number {
        if (this.field_3885 === undefined) {
            return 0;
        }
        return this.field_3885.length;
    }

    // 783 obf: bootstrap.bzc.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1435 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1880(arg0, var1);
        }
    }

    // 783 obf: bootstrap.bzc._xv
    method_1880(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_190().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3885 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3885[var2] = arg0.method_171();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_3883 = new Uint16Array(var3);
            this.field_3884 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_171();
                const var6 = QuickChatDynamicCommand.method_3751(var5);
                if (var6 !== undefined) {
                    this.field_3883[var4] = var5;
                    this.field_3884[var4] = new Uint16Array(var6.field_3869);
                    for (let var7 = 0; var7 < var6.field_3869; var7++) {
                        this.field_3884[var4][var7] = arg0.method_171();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_3886 = false;
        }
    }

    // 783 obf: bootstrap.bzc._bhr
    postDecode(): undefined {
        if (this.field_3885 === undefined) {
            return;
        }
        const var1 = this.field_169.method_3727();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_3885.length; var2++) {
                this.field_3885[var2] += var1;
            }
        }
    }

    // 783 obf: bootstrap.bzc._mvl
    method_3485(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_6269;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 783 obf: bootstrap.bzc._mvm
    method_3492(arg0: { method_462: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_3883 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3883.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_3483(var1) as { field_3867: number }).field_3867;
            if (var2 > 0) {
                arg0.method_462(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
