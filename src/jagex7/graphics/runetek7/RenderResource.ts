import { RenderResourceTracker } from './RenderResourceTracker';

// 822 obf: bootstrap.bud
export interface RenderResource {
    // 822 obf: bootstrap.bud._fwc
    method_129(): number;

    // 822 obf: bootstrap.bud._kbw
    method_155(): void;

    // 822 obf: bootstrap.bud._kby
    method_156(): void;

    // 822 obf: bootstrap.bud._kbz
    method_157(): number;

    // 822 obf: bootstrap.bud._jk
    method_150(): never;

    // 822 obf: bootstrap.bud._exp
    method_126(): number;

    // 822 obf: bootstrap.bud._bny
    method_127(): number;

    // 822 obf: bootstrap.bud._elj
    method_128(): number;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233: number;
    // 822 obf: bootstrap.bud._fvf
    field_234: number;
    // 822 obf: bootstrap.bud._kbu
    field_235: boolean;
}

// 822 obf: bootstrap.bud

// 822 obf: bootstrap.bud.<init>
// 822 obf: bootstrap.bud
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_232 = undefined;
    if (RenderResourceTracker.method_122()) {
        this.field_232 = RenderResourceTracker.method_123(this);
    }
    this.field_233 = 0;
    this.field_234 = arg0;
    this.field_235 = false;
} as {
    // 822 obf: bootstrap.bud.<init>
    new (arg0: number): RenderResource;

    // 822 obf: bootstrap.bud.<init>
    (this: RenderResource, arg0: number): void;
    // 822 obf: bootstrap.bud.prototype
    prototype: Pick<
        RenderResource,
        'method_129' | 'method_155' | 'method_156' | 'method_157' | 'method_150' | 'method_126' | 'method_127' | 'method_128'
    >;
};
// 822 obf: bootstrap.bud
class RenderResourceMethods {
    // 822 obf: bootstrap.bud._fwc
    method_129(this: RenderResource): number {
        return this.field_234;
    }

    // 822 obf: bootstrap.bud._kbw
    method_155(this: RenderResource): void {
        if (this.field_235) {
            throw new Error('1073 ');
        }
        this.field_233++;
    }

    // 822 obf: bootstrap.bud._kby
    method_156(this: RenderResource): void {
        if (this.field_233 < 1) {
            throw new Error('1074 ');
        }
        this.field_233--;
        if (this.field_233 < 1) {
            this.method_150();
            this.field_235 = true;
            RenderResourceTracker.method_124(this.field_232!);
        }
    }

    // 822 obf: bootstrap.bud._kbz
    method_157(this: RenderResource): number {
        return this.field_233;
    }

    // 822 obf: bootstrap.bud._jk
    method_150(): never {
        throw new Error('1075 ');
    }

    // 822 obf: bootstrap.bud._exp
    method_126(): number {
        return 0;
    }

    // 822 obf: bootstrap.bud._bny
    method_127(): number {
        return 0;
    }

    // 822 obf: bootstrap.bud._elj
    method_128(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
