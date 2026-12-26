import { RenderResourceTracker } from './RenderResourceTracker';

// 831 obf: bootstrap.cad
export interface RenderResource {
    // 831 obf: bootstrap.cad._fxa
    method_181(): number;

    // 831 obf: bootstrap.cad._khq
    method_417(): void;

    // 831 obf: bootstrap.cad._khr
    method_418(): void;

    // 831 obf: bootstrap.cad._khs
    method_419(): number;

    // 831 obf: bootstrap.cad._je
    method_420(): never;

    // 831 obf: bootstrap.cad._eyf
    method_178(): number;

    // 831 obf: bootstrap.cad._bpa
    method_179(): number;

    // 831 obf: bootstrap.cad._elq
    method_180(): number;
    // 831 obf: bootstrap.cad._khl
    field_1018: number | undefined;
    // 831 obf: bootstrap.cad._khm
    field_1019: number;
    // 831 obf: bootstrap.cad._fwc
    field_1020: number;
    // 831 obf: bootstrap.cad._kho
    field_1021: boolean;
}

// 831 obf: bootstrap.cad

// 831 obf: bootstrap.cad.<init>
// 831 obf: bootstrap.cad
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_1018 = undefined;
    if (RenderResourceTracker.method_174()) {
        this.field_1018 = RenderResourceTracker.method_175(this);
    }
    this.field_1019 = 0;
    this.field_1020 = arg0;
    this.field_1021 = false;
} as {
    // 831 obf: bootstrap.cad.<init>
    new (arg0: number): RenderResource;

    // 831 obf: bootstrap.cad.<init>
    (this: RenderResource, arg0: number): void;
    // 831 obf: bootstrap.cad.prototype
    prototype: Pick<
        RenderResource,
        'method_181' | 'method_417' | 'method_418' | 'method_419' | 'method_420' | 'method_178' | 'method_179' | 'method_180'
    >;
};
// 831 obf: bootstrap.cad
class RenderResourceMethods {
    // 831 obf: bootstrap.cad._fxa
    method_181(this: RenderResource): number {
        return this.field_1020;
    }

    // 831 obf: bootstrap.cad._khq
    method_417(this: RenderResource): void {
        if (this.field_1021) {
            throw new Error('336 ');
        }
        this.field_1019++;
    }

    // 831 obf: bootstrap.cad._khr
    method_418(this: RenderResource): void {
        if (this.field_1019 < 1) {
            throw new Error('337 ');
        }
        this.field_1019--;
        if (this.field_1019 < 1) {
            this.method_420();
            this.field_1021 = true;
            RenderResourceTracker.method_176(this.field_1018!);
        }
    }

    // 831 obf: bootstrap.cad._khs
    method_419(this: RenderResource): number {
        return this.field_1019;
    }

    // 831 obf: bootstrap.cad._je
    method_420(): never {
        throw new Error('338 ');
    }

    // 831 obf: bootstrap.cad._eyf
    method_178(): number {
        return 0;
    }

    // 831 obf: bootstrap.cad._bpa
    method_179(): number {
        return 0;
    }

    // 831 obf: bootstrap.cad._elq
    method_180(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
