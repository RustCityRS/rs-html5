import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 858 obf: bootstrap.bsq
export class EntityIcon {
    // 858 obf: bootstrap.bsq._pyh
    field_2282!: number;
    // 858 obf: bootstrap.bsq._pyi
    field_2283!: number;
    // 858 obf: bootstrap.bsq._pyk
    method_2749!: () => boolean;
    // 858 obf: bootstrap.bsq.position
    position: { x: number; y: number };
    // 858 obf: bootstrap.bsq._kbh
    graphic: number;
    // 858 obf: bootstrap.bsq._pye
    field_2057!: { isLoaded: () => unknown };

    // 858 obf: bootstrap.bsq.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.position
        position: { x: number; y: number };
        // 858 obf: bootstrap._kbh
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1565 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 858 obf: bootstrap.bsq.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 858 obf: bootstrap.bsq._bdo
    getPosition(this: EntityIcon): unknown {
        return this.position;
    }

    // 858 obf: bootstrap.bsq._pyd
    method_2747(this: EntityIcon): unknown {
        this.field_2057 = RGBAImage.method_401(this.graphic) as { isLoaded: () => unknown };
        return this.field_2057.isLoaded();
    }

    // 858 obf: bootstrap.bsq._pyf
    method_2748(this: EntityIcon): unknown {
        return this.field_2057;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.bsq.c
const field_4947 = 18;

// 858 obf: bootstrap.bsq._pyh
if (!Reflect.set(EntityIcon.prototype, 'field_2282', field_4947)) {
    throw new TypeError('Cannot write property field_2282');
}
// 858 obf: bootstrap.bsq.b
const field_4948 = 2;

// 858 obf: bootstrap.bsq._pyi
if (!Reflect.set(EntityIcon.prototype, 'field_2283', field_4948)) {
    throw new TypeError('Cannot write property field_2283');
}

// 858 obf: bootstrap.bsq._pyk
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_2749',
        {
            method_2749(this: EntityIcon): boolean {
                let var1: {
                    // 858 obf: bootstrap.x
                    x: number;
                    // 858 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_857();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_856();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_4947 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_4947
                );
            }
        }.method_2749
    )
) {
    throw new TypeError('Cannot write property method_2749');
}
