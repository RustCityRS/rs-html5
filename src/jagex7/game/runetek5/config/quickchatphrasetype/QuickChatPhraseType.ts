import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 822 obf: bootstrap.bfx.a
const field_6503 = '...';

// 822 obf: bootstrap.bfx
export class QuickChatPhraseType {
    // 822 obf: bootstrap.bfx._hg
    readonly myList: QuickChatPhraseTypeList;
    // 822 obf: bootstrap.bfx._he
    readonly myID: number;
    // 822 obf: bootstrap.bfx.text
    text!: string[];
    // 822 obf: bootstrap.bfx._nkr
    field_3846!: Uint16Array;
    // 822 obf: bootstrap.bfx._nkt
    field_3847!: Uint16Array[];
    // 822 obf: bootstrap.bfx._nkq
    field_3848!: Uint16Array;
    // 822 obf: bootstrap.bfx._bwk
    field_3849: boolean;
    // 822 obf: bootstrap.bfx.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1281 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_3849 = true;
    }

    // 822 obf: bootstrap.bfx._bfm
    getID(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.bfx._ewx
    method_790(arg0: Packet): string {
        let var1 = '';
        if (this.field_3846 !== undefined) {
            for (let var2 = 0; var2 < this.field_3846.length; var2++) {
                var1 += this.text[var2];
                var1 += this.myList.method_3731(
                    this.method_3732(var2),
                    this.field_3847[var2],
                    arg0.method_839(QuickChatDynamicCommand.method_3730(this.field_3846[var2])!.field_3831)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 822 obf: bootstrap.bfx._nki
    method_3733(): boolean {
        return this.field_3849;
    }

    // 822 obf: bootstrap.bfx._nkj
    method_3734(): number {
        if (this.field_3846 === undefined) {
            return 0;
        }
        return this.field_3846.length;
    }

    // 822 obf: bootstrap.bfx._nkk
    method_3732(arg0: number): unknown {
        if (this.field_3846 === undefined || arg0 < 0 || arg0 >= this.field_3846.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_3730(this.field_3846[arg0]);
    }

    // 822 obf: bootstrap.bfx._nkl
    method_3735(arg0: number, arg1: number): number {
        if (this.field_3846 === undefined || arg0 < 0 || arg0 >= this.field_3846.length) {
            return -1;
        }
        if (this.field_3847 === undefined || arg1 < 0 || arg1 >= this.field_3847.length) {
            return -1;
        }
        return this.field_3847[arg0][arg1];
    }

    // 822 obf: bootstrap.bfx._nkn
    method_3736(arg0: number): number {
        if (this.field_3848 === undefined || arg0 < 0 || arg0 >= this.field_3848.length) {
            return -1;
        }
        return this.field_3848[arg0];
    }

    // 822 obf: bootstrap.bfx._nko
    method_3737(): number {
        if (this.field_3848 === undefined) {
            return 0;
        }
        return this.field_3848.length;
    }

    // 822 obf: bootstrap.bfx.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1282 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2447(arg0, var1);
        }
    }

    // 822 obf: bootstrap.bfx._ye
    method_2447(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_841().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3848 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3848[var2] = arg0.method_116();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_3846 = new Uint16Array(var3);
            this.field_3847 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_116();
                const var6 = QuickChatDynamicCommand.method_3730(var5);
                if (var6 !== undefined) {
                    this.field_3846[var4] = var5;
                    this.field_3847[var4] = new Uint16Array(var6.field_3832);
                    for (let var7 = 0; var7 < var6.field_3832; var7++) {
                        this.field_3847[var4][var7] = arg0.method_116();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_3849 = false;
        }
    }

    // 822 obf: bootstrap.bfx._bif
    postDecode(): undefined {
        if (this.field_3848 === undefined) {
            return;
        }
        const var1 = this.myList.method_3738();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_3848.length; var2++) {
                this.field_3848[var2] += var1;
            }
        }
    }

    // 822 obf: bootstrap.bfx._nku
    method_3739(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_6503;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 822 obf: bootstrap.bfx._nkv
    method_3740(arg0: { method_823: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_3846 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3846.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_3732(var1) as { field_3830: number }).field_3830;
            if (var2 > 0) {
                arg0.method_823(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
