import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 822 obf: e.dgo.a

// 822 obf: e.dgo
export class ShaderHistory {
    // 822 obf: e.dgo.list
    private readonly list: {
        // 822 obf: e.dgo.a._ewv
        field_7403: unknown;
        // 822 obf: e.dgo.a._ewx
        field_7404: EffectList;
        // 822 obf: e.dgo.a._ewz
        field_7405: number;
    }[];

    // 822 obf: e.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 822 obf: e.dgo.a._ewv
            field_7403: unknown;
            // 822 obf: e.dgo.a._ewx
            field_7404: EffectList;
            // 822 obf: e.dgo.a._ewz
            field_7405: number;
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
                        this.method_5482(ShaderType.method_5481(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 822 obf: e.dgo._dpg
    getRecents(): {
        // 822 obf: e.dgo.a._ewv
        field_7403: unknown;
        // 822 obf: e.dgo.a._ewx
        field_7404: EffectList;
        // 822 obf: e.dgo.a._ewz
        field_7405: number;
    }[] {
        return this.list;
    }

    // 822 obf: e.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 822 obf: e.dgo._exb
    method_5482(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6167(arg0, arg1, arg2));
    }

    // 822 obf: e.dgo._exc
    method_5484(arg0: unknown): void;
    method_5484(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7404.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 822 obf: e.dgo._exd
    method_5485(arg0: unknown): void;
    method_5485(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7405 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 822 obf: e.dgo._exf
    method_5486(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7403 as { id: string }).id + ':' + var3.field_7404.toString() + ':' + var3.field_7405 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.dgo.a
const method_6167 = function initializeShaderHistoryAInstance(
    this: {
        // 822 obf: e.dgo.a._ewv
        field_7403: unknown;
        // 822 obf: e.dgo.a._ewx
        field_7404: EffectList;
        // 822 obf: e.dgo.a._ewz
        field_7405: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7403 = arg0;
    this.field_7404 = arg1;
    this.field_7405 = arg2;
} as {
    // 822 obf: e.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 822 obf: e.dgo.a._ewv
        field_7403: unknown;
        // 822 obf: e.dgo.a._ewx
        field_7404: EffectList;
        // 822 obf: e.dgo.a._ewz
        field_7405: number;
    };

    // 822 obf: e.dgo.a.<init>
    (
        this: {
            // 822 obf: e.dgo.a._ewv
            field_7403: unknown;
            // 822 obf: e.dgo.a._ewx
            field_7404: EffectList;
            // 822 obf: e.dgo.a._ewz
            field_7405: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 822 obf: e.dgo.a.prototype
    prototype: object;
};
