import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 854 obf: bootstrap.vy.a
const field_6536 = '...';

// 854 obf: bootstrap.vy
export class QuickChatPhraseType {
    // 854 obf: bootstrap.vy._hj
    readonly myList: QuickChatPhraseTypeList;
    // 854 obf: bootstrap.vy._hh
    readonly myID: number;
    // 854 obf: bootstrap.vy.text
    text!: string[];
    // 854 obf: bootstrap.vy._npq
    field_3879!: Uint16Array;
    // 854 obf: bootstrap.vy._npr
    field_3880!: Uint16Array[];
    // 854 obf: bootstrap.vy._npo
    field_3881!: Uint16Array;
    // 854 obf: bootstrap.vy._bwl
    field_3882: boolean;
    // 854 obf: bootstrap.vy.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1546 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_3882 = true;
    }

    // 854 obf: bootstrap.vy._bfe
    getID(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.vy._euk
    method_1339(arg0: Packet): string {
        let var1 = '';
        if (this.field_3879 !== undefined) {
            for (let var2 = 0; var2 < this.field_3879.length; var2++) {
                var1 += this.text[var2];
                var1 += this.myList.method_3745(
                    this.method_3699(var2),
                    this.field_3880[var2],
                    arg0.method_173(QuickChatDynamicCommand.method_3278(this.field_3879[var2])!.field_3567)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 854 obf: bootstrap.vy._npg
    method_3746(): boolean {
        return this.field_3882;
    }

    // 854 obf: bootstrap.vy._nph
    method_3688(): number {
        if (this.field_3879 === undefined) {
            return 0;
        }
        return this.field_3879.length;
    }

    // 854 obf: bootstrap.vy._npj
    method_3699(arg0: number): unknown {
        if (this.field_3879 === undefined || arg0 < 0 || arg0 >= this.field_3879.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_3278(this.field_3879[arg0]);
    }

    // 854 obf: bootstrap.vy._npl
    method_3700(arg0: number, arg1: number): number {
        if (this.field_3879 === undefined || arg0 < 0 || arg0 >= this.field_3879.length) {
            return -1;
        }
        if (this.field_3880 === undefined || arg1 < 0 || arg1 >= this.field_3880.length) {
            return -1;
        }
        return this.field_3880[arg0][arg1];
    }

    // 854 obf: bootstrap.vy._npm
    method_3697(arg0: number): number {
        if (this.field_3881 === undefined || arg0 < 0 || arg0 >= this.field_3881.length) {
            return -1;
        }
        return this.field_3881[arg0];
    }

    // 854 obf: bootstrap.vy._npn
    method_3698(): number {
        if (this.field_3881 === undefined) {
            return 0;
        }
        return this.field_3881.length;
    }

    // 854 obf: bootstrap.vy.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1547 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2057(arg0, var1);
        }
    }

    // 854 obf: bootstrap.vy._yk
    method_2057(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_111().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3881 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3881[var2] = arg0.method_112();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_3879 = new Uint16Array(var3);
            this.field_3880 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_112();
                const var6 = QuickChatDynamicCommand.method_3278(var5);
                if (var6 !== undefined) {
                    this.field_3879[var4] = var5;
                    this.field_3880[var4] = new Uint16Array(var6.field_3568);
                    for (let var7 = 0; var7 < var6.field_3568; var7++) {
                        this.field_3880[var4][var7] = arg0.method_112();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_3882 = false;
        }
    }

    // 854 obf: bootstrap.vy._bif
    postDecode(): undefined {
        if (this.field_3881 === undefined) {
            return;
        }
        const var1 = this.myList.method_3747();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_3881.length; var2++) {
                this.field_3881[var2] += var1;
            }
        }
    }

    // 854 obf: bootstrap.vy._nps
    method_3701(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_6536;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 854 obf: bootstrap.vy._npu
    method_3708(arg0: { method_157: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_3879 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3879.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_3699(var1) as { field_3566: number }).field_3566;
            if (var2 > 0) {
                arg0.method_157(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
