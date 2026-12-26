import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 854 obf: bootstrap.dq
export class EntityIcon {
    // 854 obf: bootstrap.dq._pyq
    field_2321!: number;
    // 854 obf: bootstrap.dq._pyr
    field_2322!: number;
    // 854 obf: bootstrap.dq._pyt
    method_2086!: () => boolean;
    // 854 obf: bootstrap.dq.position
    position: { x: number; y: number };
    // 854 obf: bootstrap.dq._kay
    graphic: number;
    // 854 obf: bootstrap.dq._pyo
    field_2323!: { method_587: () => unknown };

    // 854 obf: bootstrap.dq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.position
        position: { x: number; y: number };
        // 854 obf: bootstrap._kay
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1701 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 854 obf: bootstrap.dq.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 854 obf: bootstrap.dq._bdg
    method_828(this: EntityIcon): unknown {
        return this.position;
    }

    // 854 obf: bootstrap.dq._pyn
    method_2084(this: EntityIcon): unknown {
        this.field_2323 = RGBAImage.method_578(this.graphic) as { method_587: () => unknown };
        return this.field_2323.method_587();
    }

    // 854 obf: bootstrap.dq._pyp
    method_2085(this: EntityIcon): unknown {
        return this.field_2323;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.dq.a
const field_5739 = 18;

// 854 obf: bootstrap.dq._pyq
if (!Reflect.set(EntityIcon.prototype, 'field_2321', field_5739)) {
    throw new TypeError('Cannot write property field_2321');
}
// 854 obf: bootstrap.dq.c
const field_5740 = 2;

// 854 obf: bootstrap.dq._pyr
if (!Reflect.set(EntityIcon.prototype, 'field_2322', field_5740)) {
    throw new TypeError('Cannot write property field_2322');
}

// 854 obf: bootstrap.dq._pyt
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_2086',
        {
            method_2086(this: EntityIcon): boolean {
                let var1: {
                    // 854 obf: bootstrap.x
                    x: number;
                    // 854 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_1108();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_1107();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_5739 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_5739
                );
            }
        }.method_2086
    )
) {
    throw new TypeError('Cannot write property method_2086');
}
