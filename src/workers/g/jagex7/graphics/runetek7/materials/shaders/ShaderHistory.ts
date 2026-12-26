import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 822 obf: g.fsa.a

// 822 obf: g.fsa
export class ShaderHistory {
    // 822 obf: g.fsa.list
    private readonly list: {
        // 822 obf: g.fsa.a._ewv
        field_8863: unknown;
        // 822 obf: g.fsa.a._ewx
        field_8698: EffectList;
        // 822 obf: g.fsa.a._ewz
        field_8813: number;
    }[];

    // 822 obf: g.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 822 obf: g.fsa.a._ewv
            field_8863: unknown;
            // 822 obf: g.fsa.a._ewx
            field_8698: EffectList;
            // 822 obf: g.fsa.a._ewz
            field_8813: number;
        }>(0);
        if (arg0 !== undefined) {
            try {
                let var1 = 0;
                while (true) {
                    let var2 = arg0.indexOf(':', var1);
                    const var3 = parseInt(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    var2 = arg0.indexOf(':', var1);
                    const var4 = new EffectList();
                    const var5 = var4.fromString(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_6547(ShaderType.method_6545(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 822 obf: g.fsa._dpg
    getRecents(): {
        // 822 obf: g.fsa.a._ewv
        field_8863: unknown;
        // 822 obf: g.fsa.a._ewx
        field_8698: EffectList;
        // 822 obf: g.fsa.a._ewz
        field_8813: number;
    }[] {
        return this.list;
    }

    // 822 obf: g.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 822 obf: g.fsa._exb
    method_6547(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_7127(arg0, arg1, arg2));
    }

    // 822 obf: g.fsa._exc
    method_6549(arg0: unknown): void;
    method_6549(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8698.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 822 obf: g.fsa._exd
    method_6550(arg0: unknown): void;
    method_6550(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8813 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 822 obf: g.fsa._exf
    method_6551(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8863 as { id: string }).id + ':' + var3.field_8698.toString() + ':' + var3.field_8813 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.fsa.a
const method_7127 = function initializeShaderHistoryAInstance(
    this: {
        // 822 obf: g.fsa.a._ewv
        field_8863: unknown;
        // 822 obf: g.fsa.a._ewx
        field_8698: EffectList;
        // 822 obf: g.fsa.a._ewz
        field_8813: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8863 = arg0;
    this.field_8698 = arg1;
    this.field_8813 = arg2;
} as {
    // 822 obf: g.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 822 obf: g.fsa.a._ewv
        field_8863: unknown;
        // 822 obf: g.fsa.a._ewx
        field_8698: EffectList;
        // 822 obf: g.fsa.a._ewz
        field_8813: number;
    };

    // 822 obf: g.fsa.a.<init>
    (
        this: {
            // 822 obf: g.fsa.a._ewv
            field_8863: unknown;
            // 822 obf: g.fsa.a._ewx
            field_8698: EffectList;
            // 822 obf: g.fsa.a._ewz
            field_8813: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 822 obf: g.fsa.a.prototype
    prototype: object;
};
