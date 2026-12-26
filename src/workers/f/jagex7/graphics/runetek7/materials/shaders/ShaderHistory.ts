import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 858 obf: f.dgo.a

// 858 obf: f.dgo
export class ShaderHistory {
    // 858 obf: f.dgo.list
    private readonly list: {
        // 858 obf: f.dgo.a._ewv
        field_5652: unknown;
        // 858 obf: f.dgo.a._ewx
        field_5653: EffectList;
        // 858 obf: f.dgo.a._ewz
        field_5654: number;
    }[];

    // 858 obf: f.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 858 obf: f.dgo.a._ewv
            field_5652: unknown;
            // 858 obf: f.dgo.a._ewx
            field_5653: EffectList;
            // 858 obf: f.dgo.a._ewz
            field_5654: number;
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
                        this.method_4277(ShaderType.method_4276(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 858 obf: f.dgo._dpg
    getRecents(): {
        // 858 obf: f.dgo.a._ewv
        field_5652: unknown;
        // 858 obf: f.dgo.a._ewx
        field_5653: EffectList;
        // 858 obf: f.dgo.a._ewz
        field_5654: number;
    }[] {
        return this.list;
    }

    // 858 obf: f.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 858 obf: f.dgo._exb
    method_4277(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4968(arg0, arg1, arg2));
    }

    // 858 obf: f.dgo._exc
    method_4279(arg0: unknown): void;
    method_4279(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_5653.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 858 obf: f.dgo._exd
    method_4280(arg0: unknown): void;
    method_4280(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_5654 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 858 obf: f.dgo._exf
    method_4281(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_5652 as { id: string }).id + ':' + var3.field_5653.toString() + ':' + var3.field_5654 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.dgo.a
const method_4968 = function initializeShaderHistoryAInstance(
    this: {
        // 858 obf: f.dgo.a._ewv
        field_5652: unknown;
        // 858 obf: f.dgo.a._ewx
        field_5653: EffectList;
        // 858 obf: f.dgo.a._ewz
        field_5654: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_5652 = arg0;
    this.field_5653 = arg1;
    this.field_5654 = arg2;
} as {
    // 858 obf: f.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 858 obf: f.dgo.a._ewv
        field_5652: unknown;
        // 858 obf: f.dgo.a._ewx
        field_5653: EffectList;
        // 858 obf: f.dgo.a._ewz
        field_5654: number;
    };

    // 858 obf: f.dgo.a.<init>
    (
        this: {
            // 858 obf: f.dgo.a._ewv
            field_5652: unknown;
            // 858 obf: f.dgo.a._ewx
            field_5653: EffectList;
            // 858 obf: f.dgo.a._ewz
            field_5654: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 858 obf: f.dgo.a.prototype
    prototype: object;
};
