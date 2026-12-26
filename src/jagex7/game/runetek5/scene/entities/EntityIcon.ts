import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 783 obf: bootstrap.bea
export class EntityIcon {
    // 783 obf: bootstrap.bea._pat
    field_2696!: number;
    // 783 obf: bootstrap.bea._pav
    field_2697!: number;
    // 783 obf: bootstrap.bea._paw
    method_2277!: () => boolean;
    // 783 obf: bootstrap.bea.position
    position: { x: number; y: number };
    // 783 obf: bootstrap.bea._jqi
    graphic: number;
    // 783 obf: bootstrap.bea._par
    field_2698!: { method_921: () => unknown };

    // 783 obf: bootstrap.bea.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.position
        position: { x: number; y: number };
        // 783 obf: bootstrap._jqi
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1583 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 783 obf: bootstrap.bea.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 783 obf: bootstrap.bea._bda
    method_745(this: EntityIcon): unknown {
        return this.position;
    }

    // 783 obf: bootstrap.bea._pap
    method_2275(this: EntityIcon): unknown {
        this.field_2698 = RGBAImage.method_912(this.graphic) as { method_921: () => unknown };
        return this.field_2698.method_921();
    }

    // 783 obf: bootstrap.bea._pas
    method_2276(this: EntityIcon): unknown {
        return this.field_2698;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bea.c
const field_5548 = 18;

// 783 obf: bootstrap.bea._pat
if (!Reflect.set(EntityIcon.prototype, 'field_2696', field_5548)) {
    throw new TypeError('Cannot write property field_2696');
}
// 783 obf: bootstrap.bea.a
const field_5549 = 2;

// 783 obf: bootstrap.bea._pav
if (!Reflect.set(EntityIcon.prototype, 'field_2697', field_5549)) {
    throw new TypeError('Cannot write property field_2697');
}

// 783 obf: bootstrap.bea._paw
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_2277',
        {
            method_2277(this: EntityIcon): boolean {
                let var1: {
                    // 783 obf: bootstrap.x
                    x: number;
                    // 783 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_333();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_332();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_5548 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_5548
                );
            }
        }.method_2277
    )
) {
    throw new TypeError('Cannot write property method_2277');
}
