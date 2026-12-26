import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 831 obf: bootstrap.ji.a
const field_5960 = '...';

// 831 obf: bootstrap.ji
export class QuickChatPhraseType {
    // 831 obf: bootstrap.ji._hf
    readonly myList: QuickChatPhraseTypeList;
    // 831 obf: bootstrap.ji._he
    readonly myID: number;
    // 831 obf: bootstrap.ji.text
    text!: string[];
    // 831 obf: bootstrap.ji._nqq
    field_2960!: Uint16Array;
    // 831 obf: bootstrap.ji._nqs
    field_2961!: Uint16Array[];
    // 831 obf: bootstrap.ji._nqo
    field_2962!: Uint16Array;
    // 831 obf: bootstrap.ji._bxd
    field_2963: boolean;
    // 831 obf: bootstrap.ji.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('544 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_2963 = true;
    }

    // 831 obf: bootstrap.ji._bgb
    getID(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.ji._exl
    method_1409(arg0: Packet): string {
        let var1 = '';
        if (this.field_2960 !== undefined) {
            for (let var2 = 0; var2 < this.field_2960.length; var2++) {
                var1 += this.text[var2];
                var1 += this.myList.method_2489(
                    this.method_2490(var2),
                    this.field_2961[var2],
                    arg0.method_239(QuickChatDynamicCommand.method_2488(this.field_2960[var2])!.field_2945)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 831 obf: bootstrap.ji._nqh
    method_2491(): boolean {
        return this.field_2963;
    }

    // 831 obf: bootstrap.ji._nqi
    method_2492(): number {
        if (this.field_2960 === undefined) {
            return 0;
        }
        return this.field_2960.length;
    }

    // 831 obf: bootstrap.ji._nqj
    method_2490(arg0: number): unknown {
        if (this.field_2960 === undefined || arg0 < 0 || arg0 >= this.field_2960.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_2488(this.field_2960[arg0]);
    }

    // 831 obf: bootstrap.ji._nqk
    method_2493(arg0: number, arg1: number): number {
        if (this.field_2960 === undefined || arg0 < 0 || arg0 >= this.field_2960.length) {
            return -1;
        }
        if (this.field_2961 === undefined || arg1 < 0 || arg1 >= this.field_2961.length) {
            return -1;
        }
        return this.field_2961[arg0][arg1];
    }

    // 831 obf: bootstrap.ji._nqm
    method_2494(arg0: number): number {
        if (this.field_2962 === undefined || arg0 < 0 || arg0 >= this.field_2962.length) {
            return -1;
        }
        return this.field_2962[arg0];
    }

    // 831 obf: bootstrap.ji._nqn
    method_2495(): number {
        if (this.field_2962 === undefined) {
            return 0;
        }
        return this.field_2962.length;
    }

    // 831 obf: bootstrap.ji.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('545 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1983(arg0, var1);
        }
    }

    // 831 obf: bootstrap.ji._zb
    method_1983(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_241().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_2962 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_2962[var2] = arg0.method_226();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_2960 = new Uint16Array(var3);
            this.field_2961 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_226();
                const var6 = QuickChatDynamicCommand.method_2488(var5);
                if (var6 !== undefined) {
                    this.field_2960[var4] = var5;
                    this.field_2961[var4] = new Uint16Array(var6.field_2946);
                    for (let var7 = 0; var7 < var6.field_2946; var7++) {
                        this.field_2961[var4][var7] = arg0.method_226();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_2963 = false;
        }
    }

    // 831 obf: bootstrap.ji._bjc
    postDecode(): undefined {
        if (this.field_2962 === undefined) {
            return;
        }
        const var1 = this.myList.method_1984();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_2962.length; var2++) {
                this.field_2962[var2] += var1;
            }
        }
    }

    // 831 obf: bootstrap.ji._nqu
    method_2496(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_5960;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 831 obf: bootstrap.ji._nqw
    method_2497(arg0: { method_218: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_2960 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2960.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_2490(var1) as { field_2944: number }).field_2944;
            if (var2 > 0) {
                arg0.method_218(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
