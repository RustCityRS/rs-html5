import { StringTools } from '../../core/stringtools/StringTools';

// 858 obf: bootstrap.kc
export class FriendChatUser {
    // 858 obf: bootstrap.kc._bef
    field_1587: string;
    // 858 obf: bootstrap.kc._llv
    private readonly field_2326: string | undefined;
    // 858 obf: bootstrap.kc._clq
    world: number;
    // 858 obf: bootstrap.kc._ben
    field_1787: number;
    // 858 obf: bootstrap.kc._bel
    field_2107: string;
    // 858 obf: bootstrap.kc.<init>
    constructor(arg0: string, arg1: number, arg2: number, arg3: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1300 ');
        }
        this.field_1587 = arg0;
        this.field_2326 = StringTools.toBaseDisplayName(this.field_1587);
        this.world = arg1;
        this.field_1787 = arg2;
        this.field_2107 = arg3;
    }

    // 858 obf: bootstrap.kc._fey
    getDisplayName(): string {
        return this.field_1587;
    }

    // 858 obf: bootstrap.kc._llw
    method_2788(): string | undefined {
        return this.field_2326;
    }

    // 858 obf: bootstrap.kc._fuf
    getWorld(): number {
        return this.world;
    }

    // 858 obf: bootstrap.kc._lly
    getRank(): number {
        return this.field_1787;
    }

    // 858 obf: bootstrap.kc._lma
    method_2021(): string {
        return this.field_2107;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
