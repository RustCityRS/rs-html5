import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 858 obf: bootstrap.bre.a
const field_4238 = '...';

// 858 obf: bootstrap.bre
export class QuickChatPhraseType {
    // 858 obf: bootstrap.bre._ha
    readonly myList: QuickChatPhraseTypeList;
    // 858 obf: bootstrap.bre._gz
    readonly myID: number;
    // 858 obf: bootstrap.bre.text
    text!: string[];
    // 858 obf: bootstrap.bre._npl
    field_1881!: Uint16Array;
    // 858 obf: bootstrap.bre._npn
    field_1882!: Uint16Array[];
    // 858 obf: bootstrap.bre._npj
    field_1883!: Uint16Array;
    // 858 obf: bootstrap.bre._bxg
    field_1884: boolean;
    // 858 obf: bootstrap.bre.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1410 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_1884 = true;
    }

    // 858 obf: bootstrap.bre._bfv
    getID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.bre._ets
    method_909(arg0: Packet): string {
        let var1 = '';
        if (this.field_1881 !== undefined) {
            for (let var2 = 0; var2 < this.field_1881.length; var2++) {
                var1 += this.text[var2];
                var1 += this.myList.method_2155(
                    this.method_2156(var2),
                    this.field_1882[var2],
                    arg0.method_26(QuickChatDynamicCommand.method_2154(this.field_1881[var2])!.field_1866)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 858 obf: bootstrap.bre._nox
    method_2157(): boolean {
        return this.field_1884;
    }

    // 858 obf: bootstrap.bre._noy
    method_2158(): number {
        if (this.field_1881 === undefined) {
            return 0;
        }
        return this.field_1881.length;
    }

    // 858 obf: bootstrap.bre._npa
    method_2156(arg0: number): unknown {
        if (this.field_1881 === undefined || arg0 < 0 || arg0 >= this.field_1881.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_2154(this.field_1881[arg0]);
    }

    // 858 obf: bootstrap.bre._npd
    method_2159(arg0: number, arg1: number): number {
        if (this.field_1881 === undefined || arg0 < 0 || arg0 >= this.field_1881.length) {
            return -1;
        }
        if (this.field_1882 === undefined || arg1 < 0 || arg1 >= this.field_1882.length) {
            return -1;
        }
        return this.field_1882[arg0][arg1];
    }

    // 858 obf: bootstrap.bre._npf
    method_2160(arg0: number): number {
        if (this.field_1883 === undefined || arg0 < 0 || arg0 >= this.field_1883.length) {
            return -1;
        }
        return this.field_1883[arg0];
    }

    // 858 obf: bootstrap.bre._nph
    method_2161(): number {
        if (this.field_1883 === undefined) {
            return 0;
        }
        return this.field_1883.length;
    }

    // 858 obf: bootstrap.bre.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1411 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.decodeNext(arg0, var1);
        }
    }

    // 858 obf: bootstrap.bre._yh
    decodeNext(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.gjstr().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_1883 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_1883[var2] = arg0.g2();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_1881 = new Uint16Array(var3);
            this.field_1882 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.g2();
                const var6 = QuickChatDynamicCommand.method_2154(var5);
                if (var6 !== undefined) {
                    this.field_1881[var4] = var5;
                    this.field_1882[var4] = new Uint16Array(var6.field_1867);
                    for (let var7 = 0; var7 < var6.field_1867; var7++) {
                        this.field_1882[var4][var7] = arg0.g2();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_1884 = false;
        }
    }

    // 858 obf: bootstrap.bre._biz
    postDecode(): undefined {
        if (this.field_1883 === undefined) {
            return;
        }
        const var1 = this.myList.method_2162();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_1883.length; var2++) {
                this.field_1883[var2] += var1;
            }
        }
    }

    // 858 obf: bootstrap.bre._npp
    method_2163(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_4238;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 858 obf: bootstrap.bre._npq
    method_2164(arg0: { method_24: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_1881 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1881.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_2156(var1) as { field_1865: number }).field_1865;
            if (var2 > 0) {
                arg0.method_24(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
