import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 789 obf: f.fsa.a

// 789 obf: f.fsa
export class ShaderHistory {
    // 789 obf: f.fsa.list
    private readonly list: {
        // 789 obf: f.fsa.a._ewv
        field_8636: unknown;
        // 789 obf: f.fsa.a._ewx
        field_8471: EffectList;
        // 789 obf: f.fsa.a._ewz
        field_8586: number;
    }[];

    // 789 obf: f.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 789 obf: f.fsa.a._ewv
            field_8636: unknown;
            // 789 obf: f.fsa.a._ewx
            field_8471: EffectList;
            // 789 obf: f.fsa.a._ewz
            field_8586: number;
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
                        this.method_6392(ShaderType.method_6390(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 789 obf: f.fsa._dpg
    getRecents(): {
        // 789 obf: f.fsa.a._ewv
        field_8636: unknown;
        // 789 obf: f.fsa.a._ewx
        field_8471: EffectList;
        // 789 obf: f.fsa.a._ewz
        field_8586: number;
    }[] {
        return this.list;
    }

    // 789 obf: f.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 789 obf: f.fsa._exb
    method_6392(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6972(arg0, arg1, arg2));
    }

    // 789 obf: f.fsa._exc
    method_6394(arg0: unknown): void;
    method_6394(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8471.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 789 obf: f.fsa._exd
    method_6395(arg0: unknown): void;
    method_6395(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8586 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 789 obf: f.fsa._exf
    method_6396(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8636 as { id: string }).id + ':' + var3.field_8471.toString() + ':' + var3.field_8586 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.fsa.a
const method_6972 = function initializeShaderHistoryAInstance(
    this: {
        // 789 obf: f.fsa.a._ewv
        field_8636: unknown;
        // 789 obf: f.fsa.a._ewx
        field_8471: EffectList;
        // 789 obf: f.fsa.a._ewz
        field_8586: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8636 = arg0;
    this.field_8471 = arg1;
    this.field_8586 = arg2;
} as {
    // 789 obf: f.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 789 obf: f.fsa.a._ewv
        field_8636: unknown;
        // 789 obf: f.fsa.a._ewx
        field_8471: EffectList;
        // 789 obf: f.fsa.a._ewz
        field_8586: number;
    };

    // 789 obf: f.fsa.a.<init>
    (
        this: {
            // 789 obf: f.fsa.a._ewv
            field_8636: unknown;
            // 789 obf: f.fsa.a._ewx
            field_8471: EffectList;
            // 789 obf: f.fsa.a._ewz
            field_8586: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 789 obf: f.fsa.a.prototype
    prototype: object;
};
