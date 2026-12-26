import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 855 obf: f.dgo.a

// 855 obf: f.dgo
export class ShaderHistory {
    // 855 obf: f.dgo.list
    private readonly list: {
        // 855 obf: f.dgo.a._ewv
        field_7370: unknown;
        // 855 obf: f.dgo.a._ewx
        field_7371: EffectList;
        // 855 obf: f.dgo.a._ewz
        field_7372: number;
    }[];

    // 855 obf: f.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 855 obf: f.dgo.a._ewv
            field_7370: unknown;
            // 855 obf: f.dgo.a._ewx
            field_7371: EffectList;
            // 855 obf: f.dgo.a._ewz
            field_7372: number;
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
                        this.method_5478(ShaderType.method_5477(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 855 obf: f.dgo._dpg
    getRecents(): {
        // 855 obf: f.dgo.a._ewv
        field_7370: unknown;
        // 855 obf: f.dgo.a._ewx
        field_7371: EffectList;
        // 855 obf: f.dgo.a._ewz
        field_7372: number;
    }[] {
        return this.list;
    }

    // 855 obf: f.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 855 obf: f.dgo._exb
    method_5478(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6156(arg0, arg1, arg2));
    }

    // 855 obf: f.dgo._exc
    method_5480(arg0: unknown): void;
    method_5480(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7371.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 855 obf: f.dgo._exd
    method_5481(arg0: unknown): void;
    method_5481(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7372 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 855 obf: f.dgo._exf
    method_5482(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7370 as { id: string }).id + ':' + var3.field_7371.toString() + ':' + var3.field_7372 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dgo.a
const method_6156 = function initializeShaderHistoryAInstance(
    this: {
        // 855 obf: f.dgo.a._ewv
        field_7370: unknown;
        // 855 obf: f.dgo.a._ewx
        field_7371: EffectList;
        // 855 obf: f.dgo.a._ewz
        field_7372: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7370 = arg0;
    this.field_7371 = arg1;
    this.field_7372 = arg2;
} as {
    // 855 obf: f.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 855 obf: f.dgo.a._ewv
        field_7370: unknown;
        // 855 obf: f.dgo.a._ewx
        field_7371: EffectList;
        // 855 obf: f.dgo.a._ewz
        field_7372: number;
    };

    // 855 obf: f.dgo.a.<init>
    (
        this: {
            // 855 obf: f.dgo.a._ewv
            field_7370: unknown;
            // 855 obf: f.dgo.a._ewx
            field_7371: EffectList;
            // 855 obf: f.dgo.a._ewz
            field_7372: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 855 obf: f.dgo.a.prototype
    prototype: object;
};
