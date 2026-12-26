import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 780 obf: g.fsa.a

// 780 obf: g.fsa
export class ShaderHistory {
    // 780 obf: g.fsa.list
    private readonly list: {
        // 780 obf: g.fsa.a._ewv
        field_8500: unknown;
        // 780 obf: g.fsa.a._ewx
        field_8335: EffectList;
        // 780 obf: g.fsa.a._ewz
        field_8450: number;
    }[];

    // 780 obf: g.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 780 obf: g.fsa.a._ewv
            field_8500: unknown;
            // 780 obf: g.fsa.a._ewx
            field_8335: EffectList;
            // 780 obf: g.fsa.a._ewz
            field_8450: number;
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
                        this.method_6281(ShaderType.method_6279(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 780 obf: g.fsa._dpg
    getRecents(): {
        // 780 obf: g.fsa.a._ewv
        field_8500: unknown;
        // 780 obf: g.fsa.a._ewx
        field_8335: EffectList;
        // 780 obf: g.fsa.a._ewz
        field_8450: number;
    }[] {
        return this.list;
    }

    // 780 obf: g.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 780 obf: g.fsa._exb
    method_6281(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6861(arg0, arg1, arg2));
    }

    // 780 obf: g.fsa._exc
    method_6283(arg0: unknown): void;
    method_6283(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8335.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 780 obf: g.fsa._exd
    method_6284(arg0: unknown): void;
    method_6284(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8450 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 780 obf: g.fsa._exf
    method_6285(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8500 as { id: string }).id + ':' + var3.field_8335.toString() + ':' + var3.field_8450 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.fsa.a
const method_6861 = function initializeShaderHistoryAInstance(
    this: {
        // 780 obf: g.fsa.a._ewv
        field_8500: unknown;
        // 780 obf: g.fsa.a._ewx
        field_8335: EffectList;
        // 780 obf: g.fsa.a._ewz
        field_8450: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8500 = arg0;
    this.field_8335 = arg1;
    this.field_8450 = arg2;
} as {
    // 780 obf: g.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 780 obf: g.fsa.a._ewv
        field_8500: unknown;
        // 780 obf: g.fsa.a._ewx
        field_8335: EffectList;
        // 780 obf: g.fsa.a._ewz
        field_8450: number;
    };

    // 780 obf: g.fsa.a.<init>
    (
        this: {
            // 780 obf: g.fsa.a._ewv
            field_8500: unknown;
            // 780 obf: g.fsa.a._ewx
            field_8335: EffectList;
            // 780 obf: g.fsa.a._ewz
            field_8450: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 780 obf: g.fsa.a.prototype
    prototype: object;
};
