import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 822 obf: bootstrap.bde.a

// 822 obf: bootstrap.bde
export class ShaderHistory {
    // 822 obf: bootstrap.bde.list
    list: {
        // 822 obf: bootstrap.bde.a._dxd
        field_479: unknown;
        // 822 obf: bootstrap.bde.a._dxe
        field_480: EffectList;
        // 822 obf: bootstrap.bde.a._dxg
        field_481: number;
    }[];

    // 822 obf: bootstrap.bde.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 822 obf: bootstrap.bde.a._dxd
            field_479: unknown;
            // 822 obf: bootstrap.bde.a._dxe
            field_480: EffectList;
            // 822 obf: bootstrap.bde.a._dxg
            field_481: number;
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
                    const var5 = var4.method_267(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_275(ShaderType.method_274(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 822 obf: bootstrap.bde._dxh
    getRecents(): {
        // 822 obf: bootstrap.bde.a._dxd
        field_479: unknown;
        // 822 obf: bootstrap.bde.a._dxe
        field_480: EffectList;
        // 822 obf: bootstrap.bde.a._dxg
        field_481: number;
    }[] {
        return this.list;
    }

    // 822 obf: bootstrap.bde.getSize
    getSize(): number {
        return this.list.length;
    }

    // 822 obf: bootstrap.bde._dxj
    method_275(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4152(arg0, arg1, arg2));
    }

    // 822 obf: bootstrap.bde._dxl
    method_293(arg0: unknown): void;
    method_293(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_480.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 822 obf: bootstrap.bde._dxn
    method_294(arg0: unknown): void;
    method_294(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_481 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 822 obf: bootstrap.bde._dxp
    method_295(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_479 as { id: string }).id + ':' + var3.field_480.toString() + ':' + var3.field_481 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bde.a
const method_4152 = function initializeShaderHistoryAInstance(
    this: {
        // 822 obf: bootstrap.bde.a._dxd
        field_479: unknown;
        // 822 obf: bootstrap.bde.a._dxe
        field_480: EffectList;
        // 822 obf: bootstrap.bde.a._dxg
        field_481: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_479 = arg0;
    this.field_480 = arg1;
    this.field_481 = arg2;
} as {
    // 822 obf: bootstrap.bde.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 822 obf: bootstrap.bde.a._dxd
        field_479: unknown;
        // 822 obf: bootstrap.bde.a._dxe
        field_480: EffectList;
        // 822 obf: bootstrap.bde.a._dxg
        field_481: number;
    };

    // 822 obf: bootstrap.bde.a.<init>
    (
        this: {
            // 822 obf: bootstrap.bde.a._dxd
            field_479: unknown;
            // 822 obf: bootstrap.bde.a._dxe
            field_480: EffectList;
            // 822 obf: bootstrap.bde.a._dxg
            field_481: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 822 obf: bootstrap.bde.a.prototype
    prototype: object;
};
