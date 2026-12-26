import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 780 obf: bootstrap.bgm
export class EntityIcon {
    // 780 obf: bootstrap.bgm._pbf
    field_3348!: number;
    // 780 obf: bootstrap.bgm._pbh
    field_3349!: number;
    // 780 obf: bootstrap.bgm._pbi
    method_3057!: () => boolean;
    // 780 obf: bootstrap.bgm.position
    position: { x: number; y: number };
    // 780 obf: bootstrap.bgm._jqe
    graphic: number;
    // 780 obf: bootstrap.bgm._pbb
    field_3215!: { method_932: () => unknown };

    // 780 obf: bootstrap.bgm.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.position
        position: { x: number; y: number };
        // 780 obf: bootstrap._jqe
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1299 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 780 obf: bootstrap.bgm.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 780 obf: bootstrap.bgm._bdj
    method_842(this: EntityIcon): unknown {
        return this.position;
    }

    // 780 obf: bootstrap.bgm._paz
    method_3055(this: EntityIcon): unknown {
        this.field_3215 = RGBAImage.method_923(this.graphic) as { method_932: () => unknown };
        return this.field_3215.method_932();
    }

    // 780 obf: bootstrap.bgm._pbd
    method_3056(this: EntityIcon): unknown {
        return this.field_3215;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bgm.c
const field_5811 = 18;

// 780 obf: bootstrap.bgm._pbf
if (!Reflect.set(EntityIcon.prototype, 'field_3348', field_5811)) {
    throw new TypeError('Cannot write property field_3348');
}
// 780 obf: bootstrap.bgm.b
const field_5812 = 2;

// 780 obf: bootstrap.bgm._pbh
if (!Reflect.set(EntityIcon.prototype, 'field_3349', field_5812)) {
    throw new TypeError('Cannot write property field_3349');
}

// 780 obf: bootstrap.bgm._pbi
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_3057',
        {
            method_3057(this: EntityIcon): boolean {
                let var1: {
                    // 780 obf: bootstrap.x
                    x: number;
                    // 780 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_400();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_399();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_5811 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_5811
                );
            }
        }.method_3057
    )
) {
    throw new TypeError('Cannot write property method_3057');
}
