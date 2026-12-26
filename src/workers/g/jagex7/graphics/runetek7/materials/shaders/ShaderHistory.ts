import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 854 obf: g.fsa.a

// 854 obf: g.fsa
export class ShaderHistory {
    // 854 obf: g.fsa.list
    private readonly list: {
        // 854 obf: g.fsa.a._ewv
        field_8842: unknown;
        // 854 obf: g.fsa.a._ewx
        field_8678: EffectList;
        // 854 obf: g.fsa.a._ewz
        field_8792: number;
    }[];

    // 854 obf: g.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 854 obf: g.fsa.a._ewv
            field_8842: unknown;
            // 854 obf: g.fsa.a._ewx
            field_8678: EffectList;
            // 854 obf: g.fsa.a._ewz
            field_8792: number;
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
                        this.method_6531(ShaderType.method_6529(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 854 obf: g.fsa._dpg
    getRecents(): {
        // 854 obf: g.fsa.a._ewv
        field_8842: unknown;
        // 854 obf: g.fsa.a._ewx
        field_8678: EffectList;
        // 854 obf: g.fsa.a._ewz
        field_8792: number;
    }[] {
        return this.list;
    }

    // 854 obf: g.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 854 obf: g.fsa._exb
    method_6531(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_7111(arg0, arg1, arg2));
    }

    // 854 obf: g.fsa._exc
    method_6533(arg0: unknown): void;
    method_6533(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8678.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 854 obf: g.fsa._exd
    method_6534(arg0: unknown): void;
    method_6534(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8792 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 854 obf: g.fsa._exf
    method_6535(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8842 as { id: string }).id + ':' + var3.field_8678.toString() + ':' + var3.field_8792 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.fsa.a
const method_7111 = function initializeShaderHistoryAInstance(
    this: {
        // 854 obf: g.fsa.a._ewv
        field_8842: unknown;
        // 854 obf: g.fsa.a._ewx
        field_8678: EffectList;
        // 854 obf: g.fsa.a._ewz
        field_8792: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8842 = arg0;
    this.field_8678 = arg1;
    this.field_8792 = arg2;
} as {
    // 854 obf: g.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 854 obf: g.fsa.a._ewv
        field_8842: unknown;
        // 854 obf: g.fsa.a._ewx
        field_8678: EffectList;
        // 854 obf: g.fsa.a._ewz
        field_8792: number;
    };

    // 854 obf: g.fsa.a.<init>
    (
        this: {
            // 854 obf: g.fsa.a._ewv
            field_8842: unknown;
            // 854 obf: g.fsa.a._ewx
            field_8678: EffectList;
            // 854 obf: g.fsa.a._ewz
            field_8792: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 854 obf: g.fsa.a.prototype
    prototype: object;
};
