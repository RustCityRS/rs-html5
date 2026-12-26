import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 789 obf: e.dgo.a

// 789 obf: e.dgo
export class ShaderHistory {
    // 789 obf: e.dgo.list
    private readonly list: {
        // 789 obf: e.dgo.a._ewv
        field_7180: unknown;
        // 789 obf: e.dgo.a._ewx
        field_7181: EffectList;
        // 789 obf: e.dgo.a._ewz
        field_7182: number;
    }[];

    // 789 obf: e.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 789 obf: e.dgo.a._ewv
            field_7180: unknown;
            // 789 obf: e.dgo.a._ewx
            field_7181: EffectList;
            // 789 obf: e.dgo.a._ewz
            field_7182: number;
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
                        this.method_5330(ShaderType.method_5329(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 789 obf: e.dgo._dpg
    getRecents(): {
        // 789 obf: e.dgo.a._ewv
        field_7180: unknown;
        // 789 obf: e.dgo.a._ewx
        field_7181: EffectList;
        // 789 obf: e.dgo.a._ewz
        field_7182: number;
    }[] {
        return this.list;
    }

    // 789 obf: e.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 789 obf: e.dgo._exb
    method_5330(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6012(arg0, arg1, arg2));
    }

    // 789 obf: e.dgo._exc
    method_5332(arg0: unknown): void;
    method_5332(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7181.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 789 obf: e.dgo._exd
    method_5333(arg0: unknown): void;
    method_5333(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7182 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 789 obf: e.dgo._exf
    method_5334(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7180 as { id: string }).id + ':' + var3.field_7181.toString() + ':' + var3.field_7182 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.dgo.a
const method_6012 = function initializeShaderHistoryAInstance(
    this: {
        // 789 obf: e.dgo.a._ewv
        field_7180: unknown;
        // 789 obf: e.dgo.a._ewx
        field_7181: EffectList;
        // 789 obf: e.dgo.a._ewz
        field_7182: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7180 = arg0;
    this.field_7181 = arg1;
    this.field_7182 = arg2;
} as {
    // 789 obf: e.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 789 obf: e.dgo.a._ewv
        field_7180: unknown;
        // 789 obf: e.dgo.a._ewx
        field_7181: EffectList;
        // 789 obf: e.dgo.a._ewz
        field_7182: number;
    };

    // 789 obf: e.dgo.a.<init>
    (
        this: {
            // 789 obf: e.dgo.a._ewv
            field_7180: unknown;
            // 789 obf: e.dgo.a._ewx
            field_7181: EffectList;
            // 789 obf: e.dgo.a._ewz
            field_7182: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 789 obf: e.dgo.a.prototype
    prototype: object;
};
