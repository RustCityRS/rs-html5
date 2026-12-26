import type { Packet } from '../../../../bytepacking/Packet';
import type { QuickChatCatTypeList } from './QuickChatCatTypeList';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// 858 obf: bootstrap.cbj
export class QuickChatCatType {
    // 858 obf: bootstrap.cbj._ha
    readonly myList: QuickChatCatTypeList;
    // 858 obf: bootstrap.cbj._gz
    readonly myID: number;
    // 858 obf: bootstrap.cbj._mvn
    field_1885!: string;
    // 858 obf: bootstrap.cbj._mvp
    field_1886!: Uint16Array;
    // 858 obf: bootstrap.cbj._mvr
    field_1887!: Uint16Array;
    // 858 obf: bootstrap.cbj._mvs
    field_1888!: Uint16Array;
    // 858 obf: bootstrap.cbj._mvu
    field_1889!: Uint16Array;
    // 858 obf: bootstrap.cbj._mva
    private field_1890: boolean;
    // 858 obf: bootstrap.cbj.<init>
    constructor(arg0: number, arg1: QuickChatCatTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1370 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_1890 = false;
    }

    // 858 obf: bootstrap.cbj._mvb
    method_2166(): string {
        return this.field_1885;
    }

    // 858 obf: bootstrap.cbj._mvc
    method_2167(arg0: number): number {
        if (this.field_1886 === undefined) {
            return -1;
        }
        return this.field_1886[arg0];
    }

    // 858 obf: bootstrap.cbj._mve
    method_2168(arg0: number): number {
        if (this.field_1886 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_1886.length; var1++) {
            if (this.field_1887[var1] === arg0) {
                return this.field_1886[var1];
            }
        }
        return -1;
    }

    // 858 obf: bootstrap.cbj._mvf
    method_2140(arg0: number): number {
        if (this.field_1888 === undefined) {
            return -1;
        }
        return this.field_1888[arg0];
    }

    // 858 obf: bootstrap.cbj._mvg
    method_2169(arg0: number): number {
        if (this.field_1888 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_1888.length; var1++) {
            if (this.field_1889[var1] === arg0) {
                return this.field_1888[var1];
            }
        }
        return -1;
    }

    // 858 obf: bootstrap.cbj._mvh
    method_2170(): boolean {
        return this.field_1890;
    }

    // 858 obf: bootstrap.cbj._mvi
    method_2171(): number {
        if (this.field_1888 === undefined) {
            return 0;
        }
        return this.field_1888.length;
    }

    // 858 obf: bootstrap.cbj._mvj
    method_2172(): number {
        if (this.field_1886 === undefined) {
            return 0;
        }
        return this.field_1886.length;
    }

    // 858 obf: bootstrap.cbj._mvk
    method_2173(arg0: number): number {
        if (this.field_1887 === undefined) {
            return -1;
        }
        return this.field_1887[arg0];
    }

    // 858 obf: bootstrap.cbj._mvl
    method_2174(arg0: number): number {
        if (this.field_1889 === undefined) {
            return -1;
        }
        return this.field_1889[arg0];
    }

    // 858 obf: bootstrap.cbj.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1371 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.decodeNext(arg0, var1);
        }
    }

    // 858 obf: bootstrap.cbj._yh
    decodeNext(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.field_1885 = arg0.gjstr();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_1886 = new Uint16Array(var1);
            this.field_1887 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_1886[var2] = arg0.g2();
                const var3 = arg0.g1s();
                this.field_1887[var2] = var3 === 0 ? 0 : CP1252.decodeChar(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_1888 = new Uint16Array(var4);
            this.field_1889 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_1888[var5] = arg0.g2();
                const var6 = arg0.g1s();
                this.field_1889[var5] = var6 === 0 ? 0 : CP1252.decodeChar(var6);
            }
        } else if (arg1 === 4) {
            this.field_1890 = true;
        }
    }

    // 858 obf: bootstrap.cbj._biz
    postDecode(): void {
        const var1 = this.myList.method_2162();
        if (this.myID > var1) {
            if (this.field_1888 !== undefined) {
                for (let var2 = 0; var2 < this.field_1888.length; var2++) {
                    this.field_1888[var2] += var1;
                }
            }
            if (this.field_1886 !== undefined) {
                for (let var3 = 0; var3 < this.field_1886.length; var3++) {
                    this.field_1886[var3] += var1;
                }
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
