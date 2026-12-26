import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 780 obf: bootstrap.uh.a
const field_5167 = '...';

// 780 obf: bootstrap.uh
export class QuickChatPhraseType {
    // 780 obf: bootstrap.uh._gx
    readonly field_2127: QuickChatPhraseTypeList;
    // 780 obf: bootstrap.uh._gv
    readonly myID: number;
    // 780 obf: bootstrap.uh.text
    text!: string[];
    // 780 obf: bootstrap.uh._mwc
    field_2353!: Uint16Array;
    // 780 obf: bootstrap.uh._mwd
    field_2354!: Uint16Array[];
    // 780 obf: bootstrap.uh._mwb
    field_2355!: Uint16Array;
    // 780 obf: bootstrap.uh._bwg
    field_2356: boolean;
    // 780 obf: bootstrap.uh.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1157 ');
        }
        this.myID = arg0;
        this.field_2127 = arg1;

        this.field_2356 = true;
    }

    // 780 obf: bootstrap.uh._bfj
    getID(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.uh._esd
    method_773(arg0: Packet): string {
        let var1 = '';
        if (this.field_2353 !== undefined) {
            for (let var2 = 0; var2 < this.field_2353.length; var2++) {
                var1 += this.text[var2];
                var1 += this.field_2127.method_1849(
                    this.method_1850(var2),
                    this.field_2354[var2],
                    arg0.method_313(QuickChatDynamicCommand.method_1848(this.field_2353[var2])!.field_2338)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 780 obf: bootstrap.uh._mvs
    method_1851(): boolean {
        return this.field_2356;
    }

    // 780 obf: bootstrap.uh._mvt
    method_1852(): number {
        if (this.field_2353 === undefined) {
            return 0;
        }
        return this.field_2353.length;
    }

    // 780 obf: bootstrap.uh._mvv
    method_1850(arg0: number): unknown {
        if (this.field_2353 === undefined || arg0 < 0 || arg0 >= this.field_2353.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_1848(this.field_2353[arg0]);
    }

    // 780 obf: bootstrap.uh._mvx
    method_1853(arg0: number, arg1: number): number {
        if (this.field_2353 === undefined || arg0 < 0 || arg0 >= this.field_2353.length) {
            return -1;
        }
        if (this.field_2354 === undefined || arg1 < 0 || arg1 >= this.field_2354.length) {
            return -1;
        }
        return this.field_2354[arg0][arg1];
    }

    // 780 obf: bootstrap.uh._mvy
    method_1854(arg0: number): number {
        if (this.field_2355 === undefined || arg0 < 0 || arg0 >= this.field_2355.length) {
            return -1;
        }
        return this.field_2355[arg0];
    }

    // 780 obf: bootstrap.uh._mvz
    method_1855(): number {
        if (this.field_2355 === undefined) {
            return 0;
        }
        return this.field_2355.length;
    }

    // 780 obf: bootstrap.uh.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1158 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1802(arg0, var1);
        }
    }

    // 780 obf: bootstrap.uh._ye
    method_1802(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_315().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_2355 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_2355[var2] = arg0.method_69();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_2353 = new Uint16Array(var3);
            this.field_2354 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_69();
                const var6 = QuickChatDynamicCommand.method_1848(var5);
                if (var6 !== undefined) {
                    this.field_2353[var4] = var5;
                    this.field_2354[var4] = new Uint16Array(var6.field_2339);
                    for (let var7 = 0; var7 < var6.field_2339; var7++) {
                        this.field_2354[var4][var7] = arg0.method_69();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_2356 = false;
        }
    }

    // 780 obf: bootstrap.uh._bii
    postDecode(): undefined {
        if (this.field_2355 === undefined) {
            return;
        }
        const var1 = this.field_2127.method_1819();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_2355.length; var2++) {
                this.field_2355[var2] += var1;
            }
        }
    }

    // 780 obf: bootstrap.uh._mwe
    method_1856(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_5167;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 780 obf: bootstrap.uh._mwg
    method_1857(arg0: { method_294: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_2353 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2353.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_1850(var1) as { field_2337: number }).field_2337;
            if (var2 > 0) {
                arg0.method_294(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
