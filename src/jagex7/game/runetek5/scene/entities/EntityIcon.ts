import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 855 obf: bootstrap.cbf
export class EntityIcon {
    // 855 obf: bootstrap.cbf._pzh
    field_430!: number;
    // 855 obf: bootstrap.cbf._pzj
    field_431!: number;
    // 855 obf: bootstrap.cbf._pzk
    method_232!: () => boolean;
    // 855 obf: bootstrap.cbf.position
    position: { x: number; y: number };
    // 855 obf: bootstrap.cbf._kbg
    graphic: number;
    // 855 obf: bootstrap.cbf._pze
    field_432!: { method_233: () => unknown };

    // 855 obf: bootstrap.cbf.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.position
        position: { x: number; y: number };
        // 855 obf: bootstrap._kbg
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1492 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 855 obf: bootstrap.cbf.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 855 obf: bootstrap.cbf._bda
    method_229(this: EntityIcon): unknown {
        return this.position;
    }

    // 855 obf: bootstrap.cbf._pzc
    method_230(this: EntityIcon): unknown {
        this.field_432 = RGBAImage.method_211(this.graphic) as { method_233: () => unknown };
        return this.field_432.method_233();
    }

    // 855 obf: bootstrap.cbf._pzf
    method_231(this: EntityIcon): unknown {
        return this.field_432;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.cbf.a
const field_4401 = 18;

// 855 obf: bootstrap.cbf._pzh
if (!Reflect.set(EntityIcon.prototype, 'field_430', field_4401)) {
    throw new TypeError('Cannot write property field_430');
}
// 855 obf: bootstrap.cbf.c
const field_4402 = 2;

// 855 obf: bootstrap.cbf._pzj
if (!Reflect.set(EntityIcon.prototype, 'field_431', field_4402)) {
    throw new TypeError('Cannot write property field_431');
}

// 855 obf: bootstrap.cbf._pzk
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_232',
        {
            method_232(this: EntityIcon): boolean {
                let var1: {
                    // 855 obf: bootstrap.x
                    x: number;
                    // 855 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_223();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_222();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_4401 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_4401
                );
            }
        }.method_232
    )
) {
    throw new TypeError('Cannot write property method_232');
}
