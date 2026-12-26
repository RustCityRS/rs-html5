import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 789 obf: bootstrap.bah
export class EntityIcon {
    // 789 obf: bootstrap.bah._pig
    field_4064!: number;
    // 789 obf: bootstrap.bah._pih
    field_4065!: number;
    // 789 obf: bootstrap.bah._pii
    method_3803!: () => boolean;
    // 789 obf: bootstrap.bah.position
    position: { x: number; y: number };
    // 789 obf: bootstrap.bah._jtd
    graphic: number;
    // 789 obf: bootstrap.bah._pic
    field_1973!: { method_856: () => unknown };

    // 789 obf: bootstrap.bah.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.position
        position: { x: number; y: number };
        // 789 obf: bootstrap._jtd
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1123 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 789 obf: bootstrap.bah.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 789 obf: bootstrap.bah._bct
    method_573(this: EntityIcon): unknown {
        return this.position;
    }

    // 789 obf: bootstrap.bah._pib
    method_3801(this: EntityIcon): unknown {
        this.field_1973 = RGBAImage.method_256(this.graphic) as { method_856: () => unknown };
        return this.field_1973.method_856();
    }

    // 789 obf: bootstrap.bah._pie
    method_3802(this: EntityIcon): unknown {
        return this.field_1973;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bah.a
const field_6415 = 18;

// 789 obf: bootstrap.bah._pig
if (!Reflect.set(EntityIcon.prototype, 'field_4064', field_6415)) {
    throw new TypeError('Cannot write property field_4064');
}
// 789 obf: bootstrap.bah.c
const field_6416 = 2;

// 789 obf: bootstrap.bah._pih
if (!Reflect.set(EntityIcon.prototype, 'field_4065', field_6416)) {
    throw new TypeError('Cannot write property field_4065');
}

// 789 obf: bootstrap.bah._pii
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_3803',
        {
            method_3803(this: EntityIcon): boolean {
                let var1: {
                    // 789 obf: bootstrap.x
                    x: number;
                    // 789 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_721();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_720();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_6415 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_6415
                );
            }
        }.method_3803
    )
) {
    throw new TypeError('Cannot write property method_3803');
}
