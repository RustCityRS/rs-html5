import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';

// 822 obf: bootstrap.sf
export class EntityIcon {
    // 822 obf: bootstrap.sf._pqe
    field_3526!: number;
    // 822 obf: bootstrap.sf._pqg
    field_3527!: number;
    // 822 obf: bootstrap.sf._pqh
    method_3456!: () => boolean;
    // 822 obf: bootstrap.sf.position
    position: { x: number; y: number };
    // 822 obf: bootstrap.sf._jxm
    graphic: number;
    // 822 obf: bootstrap.sf._pqa
    field_3528!: { method_570: () => unknown };

    // 822 obf: bootstrap.sf.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.position
        position: { x: number; y: number };
        // 822 obf: bootstrap._jxm
        graphic: number;
    }) {
        if (arg0.position === undefined || arg0.graphic === undefined) {
            throw new Error('1433 ');
        }

        this.position = arg0.position;
        this.graphic = arg0.graphic;
    }

    // 822 obf: bootstrap.sf.setPosition
    setPosition(this: EntityIcon, arg0: number, arg1: number): void {
        this.position.x = arg0;
        this.position.y = arg1;
    }

    // 822 obf: bootstrap.sf._bdn
    method_347(this: EntityIcon): unknown {
        return this.position;
    }

    // 822 obf: bootstrap.sf._ppy
    method_3454(this: EntityIcon): unknown {
        this.field_3528 = RGBAImage.method_561(this.graphic) as { method_570: () => unknown };
        return this.field_3528.method_570();
    }

    // 822 obf: bootstrap.sf._pqc
    method_3455(this: EntityIcon): unknown {
        return this.field_3528;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.sf.c
const field_6311 = 18;

// 822 obf: bootstrap.sf._pqe
if (!Reflect.set(EntityIcon.prototype, 'field_3526', field_6311)) {
    throw new TypeError('Cannot write property field_3526');
}
// 822 obf: bootstrap.sf.b
const field_6312 = 2;

// 822 obf: bootstrap.sf._pqg
if (!Reflect.set(EntityIcon.prototype, 'field_3527', field_6312)) {
    throw new TypeError('Cannot write property field_3527');
}

// 822 obf: bootstrap.sf._pqh
if (
    !Reflect.set(
        EntityIcon.prototype,
        'method_3456',
        {
            method_3456(this: EntityIcon): boolean {
                let var1: {
                    // 822 obf: bootstrap.x
                    x: number;
                    // 822 obf: bootstrap.y
                    y: number;
                };
                const var2 = Mouse.method_990();
                if (var2 !== undefined) {
                    var1 = var2.position;
                } else {
                    var1 = Mouse.method_989();
                }
                return (
                    var1.x >= this.position.x &&
                    var1.x <= this.position.x + field_6311 &&
                    var1.y >= this.position.y &&
                    var1.y <= this.position.y + field_6311
                );
            }
        }.method_3456
    )
) {
    throw new TypeError('Cannot write property method_3456');
}
