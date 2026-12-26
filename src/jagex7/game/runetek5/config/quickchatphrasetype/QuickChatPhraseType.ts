import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 789 obf: bootstrap.ei.a
const field_6338 = '...';

// 789 obf: bootstrap.ei
export class QuickChatPhraseType {
    // 789 obf: bootstrap.ei._he
    readonly field_1624: QuickChatPhraseTypeList;
    // 789 obf: bootstrap.ei._hc
    readonly myID: number;
    // 789 obf: bootstrap.ei.text
    text!: string[];
    // 789 obf: bootstrap.ei._ndc
    field_4011!: Uint16Array;
    // 789 obf: bootstrap.ei._nde
    field_4012!: Uint16Array[];
    // 789 obf: bootstrap.ei._ndb
    field_4013!: Uint16Array;
    // 789 obf: bootstrap.ei._bwl
    field_3950: boolean;
    // 789 obf: bootstrap.ei.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('972 ');
        }
        this.myID = arg0;
        this.field_1624 = arg1;

        this.field_3950 = true;
    }

    // 789 obf: bootstrap.ei._ber
    getID(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.ei._etz
    method_931(arg0: Packet): string {
        let var1 = '';
        if (this.field_4011 !== undefined) {
            for (let var2 = 0; var2 < this.field_4011.length; var2++) {
                var1 += this.text[var2];
                var1 += this.field_1624.method_3676(
                    this.method_3753(var2),
                    this.field_4012[var2],
                    arg0.method_303(QuickChatDynamicCommand.method_3594(this.field_4011[var2])!.field_3838)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 789 obf: bootstrap.ei._nct
    method_3754(): boolean {
        return this.field_3950;
    }

    // 789 obf: bootstrap.ei._ncv
    method_3755(): number {
        if (this.field_4011 === undefined) {
            return 0;
        }
        return this.field_4011.length;
    }

    // 789 obf: bootstrap.ei._ncw
    method_3753(arg0: number): unknown {
        if (this.field_4011 === undefined || arg0 < 0 || arg0 >= this.field_4011.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_3594(this.field_4011[arg0]);
    }

    // 789 obf: bootstrap.ei._ncx
    method_3756(arg0: number, arg1: number): number {
        if (this.field_4011 === undefined || arg0 < 0 || arg0 >= this.field_4011.length) {
            return -1;
        }
        if (this.field_4012 === undefined || arg1 < 0 || arg1 >= this.field_4012.length) {
            return -1;
        }
        return this.field_4012[arg0][arg1];
    }

    // 789 obf: bootstrap.ei._ncy
    method_3757(arg0: number): number {
        if (this.field_4013 === undefined || arg0 < 0 || arg0 >= this.field_4013.length) {
            return -1;
        }
        return this.field_4013[arg0];
    }

    // 789 obf: bootstrap.ei._ncz
    method_3758(): number {
        if (this.field_4013 === undefined) {
            return 0;
        }
        return this.field_4013.length;
    }

    // 789 obf: bootstrap.ei.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('973 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1887(arg0, var1);
        }
    }

    // 789 obf: bootstrap.ei._xl
    method_1887(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_305().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_4013 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_4013[var2] = arg0.method_46();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_4011 = new Uint16Array(var3);
            this.field_4012 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_46();
                const var6 = QuickChatDynamicCommand.method_3594(var5);
                if (var6 !== undefined) {
                    this.field_4011[var4] = var5;
                    this.field_4012[var4] = new Uint16Array(var6.field_3839);
                    for (let var7 = 0; var7 < var6.field_3839; var7++) {
                        this.field_4012[var4][var7] = arg0.method_46();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_3950 = false;
        }
    }

    // 789 obf: bootstrap.ei._bhq
    postDecode(): undefined {
        if (this.field_4013 === undefined) {
            return;
        }
        const var1 = this.field_1624.method_3605();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_4013.length; var2++) {
                this.field_4013[var2] += var1;
            }
        }
    }

    // 789 obf: bootstrap.ei._ndg
    method_3759(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_6338;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 789 obf: bootstrap.ei._ndi
    method_3760(arg0: { method_284: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_4011 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_4011.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_3753(var1) as { field_3837: number }).field_3837;
            if (var2 > 0) {
                arg0.method_284(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
