import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 831 obf: bootstrap.bqy
export class EntityIcon {
    // 831 obf: bootstrap.bqy._pxn
    field_4241!: number;
    // 831 obf: bootstrap.bqy._pxp
    field_4242!: number;
    // 831 obf: bootstrap.bqy._pxr
    method_3976!: () => boolean;
    // 831 obf: bootstrap.bqy.position
    position: { x: number; y: number };
    // 831 obf: bootstrap.bqy._kdk
    graphic: number;
    // 831 obf: bootstrap.bqy._pxk
    field_2893!: { method_815: () => unknown };

    // 831 obf: bootstrap.bqy.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.position
        position: { x: number; y: number };
        // 831 obf: bootstrap._kdk
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('696 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 831 obf: bootstrap.bqy.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 831 obf: bootstrap.bqy._bdx
    method_942(this: EntityIcon): unknown {
        return this.position;
    }

    // 831 obf: bootstrap.bqy._pxi
    method_3974(this: EntityIcon): unknown {
        this.field_2893 = RGBAImage.method_805(this.graphic) as { method_815: () => unknown };
        return this.field_2893.method_815();
    }

    // 831 obf: bootstrap.bqy._pxm
    method_3975(this: EntityIcon): unknown {
        return this.field_2893;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bqy.a
const field_6927 = 18;

// 831 obf: bootstrap.bqy._pxn
if (!Reflect.set(EntityIcon.prototype, 'field_4241', field_6927)) {
    throw new TypeError('Cannot write property field_4241');
}
// 831 obf: bootstrap.bqy.c
const field_6928 = 2;

// 831 obf: bootstrap.bqy._pxp
if (!Reflect.set(EntityIcon.prototype, 'field_4242', field_6928)) {
    throw new TypeError('Cannot write property field_4242');
}

// 831 obf: bootstrap.bqy._pxr
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_3976',
        {
            method_3976(this: EntityIcon): boolean {
                let var1: {
                    // 831 obf: bootstrap.x
                    x: number;
                    // 831 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_110();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_109();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_6927 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_6927
                );
            }
        }.method_3976
    )
) {
    throw new TypeError('Cannot write property method_3976');
}
