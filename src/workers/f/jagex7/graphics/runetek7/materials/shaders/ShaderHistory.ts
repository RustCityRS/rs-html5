import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 854 obf: f.dgo.a

// 854 obf: f.dgo
export class ShaderHistory {
    // 854 obf: f.dgo.list
    private readonly list: {
        // 854 obf: f.dgo.a._ewv
        field_7380: unknown;
        // 854 obf: f.dgo.a._ewx
        field_7381: EffectList;
        // 854 obf: f.dgo.a._ewz
        field_7382: number;
    }[];

    // 854 obf: f.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 854 obf: f.dgo.a._ewv
            field_7380: unknown;
            // 854 obf: f.dgo.a._ewx
            field_7381: EffectList;
            // 854 obf: f.dgo.a._ewz
            field_7382: number;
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
                        this.method_5470(ShaderType.method_5469(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 854 obf: f.dgo._dpg
    getRecents(): {
        // 854 obf: f.dgo.a._ewv
        field_7380: unknown;
        // 854 obf: f.dgo.a._ewx
        field_7381: EffectList;
        // 854 obf: f.dgo.a._ewz
        field_7382: number;
    }[] {
        return this.list;
    }

    // 854 obf: f.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 854 obf: f.dgo._exb
    method_5470(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6151(arg0, arg1, arg2));
    }

    // 854 obf: f.dgo._exc
    method_5472(arg0: unknown): void;
    method_5472(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7381.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 854 obf: f.dgo._exd
    method_5473(arg0: unknown): void;
    method_5473(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7382 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 854 obf: f.dgo._exf
    method_5474(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7380 as { id: string }).id + ':' + var3.field_7381.toString() + ':' + var3.field_7382 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.dgo.a
const method_6151 = function initializeShaderHistoryAInstance(
    this: {
        // 854 obf: f.dgo.a._ewv
        field_7380: unknown;
        // 854 obf: f.dgo.a._ewx
        field_7381: EffectList;
        // 854 obf: f.dgo.a._ewz
        field_7382: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7380 = arg0;
    this.field_7381 = arg1;
    this.field_7382 = arg2;
} as {
    // 854 obf: f.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 854 obf: f.dgo.a._ewv
        field_7380: unknown;
        // 854 obf: f.dgo.a._ewx
        field_7381: EffectList;
        // 854 obf: f.dgo.a._ewz
        field_7382: number;
    };

    // 854 obf: f.dgo.a.<init>
    (
        this: {
            // 854 obf: f.dgo.a._ewv
            field_7380: unknown;
            // 854 obf: f.dgo.a._ewx
            field_7381: EffectList;
            // 854 obf: f.dgo.a._ewz
            field_7382: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 854 obf: f.dgo.a.prototype
    prototype: object;
};
