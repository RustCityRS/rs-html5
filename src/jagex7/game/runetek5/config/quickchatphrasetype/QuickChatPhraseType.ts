import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

// 855 obf: bootstrap.bdm.a
const field_6251 = '...';

// 855 obf: bootstrap.bdm
export class QuickChatPhraseType {
    // 855 obf: bootstrap.bdm._hg
    readonly myList: QuickChatPhraseTypeList;
    // 855 obf: bootstrap.bdm._he
    readonly myID: number;
    // 855 obf: bootstrap.bdm.text
    text!: string[];
    // 855 obf: bootstrap.bdm._npr
    field_3635!: Uint16Array;
    // 855 obf: bootstrap.bdm._nps
    field_3636!: Uint16Array[];
    // 855 obf: bootstrap.bdm._npq
    field_3637!: Uint16Array;
    // 855 obf: bootstrap.bdm._bwd
    field_3638: boolean;
    // 855 obf: bootstrap.bdm.<init>
    constructor(arg0: number, arg1: QuickChatPhraseTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1337 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_3638 = true;
    }

    // 855 obf: bootstrap.bdm._bfd
    getID(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.bdm._etf
    method_1144(arg0: Packet): string {
        let var1 = '';
        if (this.field_3635 !== undefined) {
            for (let var2 = 0; var2 < this.field_3635.length; var2++) {
                var1 += this.text[var2];
                var1 += this.myList.method_3569(
                    this.method_3570(var2),
                    this.field_3636[var2],
                    arg0.method_659(QuickChatDynamicCommand.method_3568(this.field_3635[var2])!.field_3620)
                );
            }
        }
        var1 += this.text[this.text.length - 1];
        return var1;
    }

    // 855 obf: bootstrap.bdm._nph
    method_3571(): boolean {
        return this.field_3638;
    }

    // 855 obf: bootstrap.bdm._npi
    method_3572(): number {
        if (this.field_3635 === undefined) {
            return 0;
        }
        return this.field_3635.length;
    }

    // 855 obf: bootstrap.bdm._npk
    method_3570(arg0: number): unknown {
        if (this.field_3635 === undefined || arg0 < 0 || arg0 >= this.field_3635.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.method_3568(this.field_3635[arg0]);
    }

    // 855 obf: bootstrap.bdm._npl
    method_3573(arg0: number, arg1: number): number {
        if (this.field_3635 === undefined || arg0 < 0 || arg0 >= this.field_3635.length) {
            return -1;
        }
        if (this.field_3636 === undefined || arg1 < 0 || arg1 >= this.field_3636.length) {
            return -1;
        }
        return this.field_3636[arg0][arg1];
    }

    // 855 obf: bootstrap.bdm._npn
    method_3574(arg0: number): number {
        if (this.field_3637 === undefined || arg0 < 0 || arg0 >= this.field_3637.length) {
            return -1;
        }
        return this.field_3637[arg0];
    }

    // 855 obf: bootstrap.bdm._npo
    method_3575(): number {
        if (this.field_3637 === undefined) {
            return 0;
        }
        return this.field_3637.length;
    }

    // 855 obf: bootstrap.bdm.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1338 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1997(arg0, var1);
        }
    }

    // 855 obf: bootstrap.bdm._yd
    method_1997(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.text = arg0.method_661().split('<');
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3637 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3637[var2] = arg0.method_142();
            }
        } else if (arg1 === 3) {
            const var3 = arg0.g1();
            this.field_3635 = new Uint16Array(var3);
            this.field_3636 = new Array<Uint16Array>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                const var5 = arg0.method_142();
                const var6 = QuickChatDynamicCommand.method_3568(var5);
                if (var6 !== undefined) {
                    this.field_3635[var4] = var5;
                    this.field_3636[var4] = new Uint16Array(var6.field_3621);
                    for (let var7 = 0; var7 < var6.field_3621; var7++) {
                        this.field_3636[var4][var7] = arg0.method_142();
                    }
                }
            }
        } else if (arg1 === 4) {
            this.field_3638 = false;
        }
    }

    // 855 obf: bootstrap.bdm._bhu
    postDecode(): undefined {
        if (this.field_3637 === undefined) {
            return;
        }
        const var1 = this.myList.method_3576();
        if (this.myID > var1) {
            for (let var2 = 0; var2 < this.field_3637.length; var2++) {
                this.field_3637[var2] += var1;
            }
        }
    }

    // 855 obf: bootstrap.bdm._npt
    method_3577(): string {
        if (this.text === undefined) {
            return '';
        }
        let var1 = this.text[0];
        for (let var2 = 1; var2 < this.text.length; var2++) {
            var1 += field_6251;
            var1 += this.text[var2];
        }
        return var1;
    }

    // 855 obf: bootstrap.bdm._npu
    method_3578(arg0: { method_640: (arg0: unknown, arg1: number) => void }, arg1: unknown[]): undefined {
        if (this.field_3635 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3635.length && var1 < arg1.length; var1++) {
            const var2 = (this.method_3570(var1) as { field_3619: number }).field_3619;
            if (var2 > 0) {
                arg0.method_640(arg1[var1], var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
