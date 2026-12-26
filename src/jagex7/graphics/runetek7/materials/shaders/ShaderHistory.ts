import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 855 obf: bootstrap.bat.a

// 855 obf: bootstrap.bat
export class ShaderHistory {
    // 855 obf: bootstrap.bat.list
    list: {
        // 855 obf: bootstrap.bat.a._dua
        field_748: unknown;
        // 855 obf: bootstrap.bat.a._dub
        field_749: EffectList;
        // 855 obf: bootstrap.bat.a._duc
        field_730: number;
    }[];

    // 855 obf: bootstrap.bat.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 855 obf: bootstrap.bat.a._dua
            field_748: unknown;
            // 855 obf: bootstrap.bat.a._dub
            field_749: EffectList;
            // 855 obf: bootstrap.bat.a._duc
            field_730: number;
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
                    const var5 = var4.method_386(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_392(ShaderType.method_390(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 855 obf: bootstrap.bat._due
    getRecents(): {
        // 855 obf: bootstrap.bat.a._dua
        field_748: unknown;
        // 855 obf: bootstrap.bat.a._dub
        field_749: EffectList;
        // 855 obf: bootstrap.bat.a._duc
        field_730: number;
    }[] {
        return this.list;
    }

    // 855 obf: bootstrap.bat.getSize
    getSize(): number {
        return this.list.length;
    }

    // 855 obf: bootstrap.bat._duf
    method_392(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4210(arg0, arg1, arg2));
    }

    // 855 obf: bootstrap.bat._dug
    method_415(arg0: unknown): void;
    method_415(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_749.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 855 obf: bootstrap.bat._dui
    method_416(arg0: unknown): void;
    method_416(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_730 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 855 obf: bootstrap.bat._duk
    method_417(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_748 as { id: string }).id + ':' + var3.field_749.toString() + ':' + var3.field_730 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bat.a
const method_4210 = function initializeShaderHistoryAInstance(
    this: {
        // 855 obf: bootstrap.bat.a._dua
        field_748: unknown;
        // 855 obf: bootstrap.bat.a._dub
        field_749: EffectList;
        // 855 obf: bootstrap.bat.a._duc
        field_730: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_748 = arg0;
    this.field_749 = arg1;
    this.field_730 = arg2;
} as {
    // 855 obf: bootstrap.bat.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 855 obf: bootstrap.bat.a._dua
        field_748: unknown;
        // 855 obf: bootstrap.bat.a._dub
        field_749: EffectList;
        // 855 obf: bootstrap.bat.a._duc
        field_730: number;
    };

    // 855 obf: bootstrap.bat.a.<init>
    (
        this: {
            // 855 obf: bootstrap.bat.a._dua
            field_748: unknown;
            // 855 obf: bootstrap.bat.a._dub
            field_749: EffectList;
            // 855 obf: bootstrap.bat.a._duc
            field_730: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 855 obf: bootstrap.bat.a.prototype
    prototype: object;
};
