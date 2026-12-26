import { RenderResourceTracker } from './RenderResourceTracker';

// 854 obf: bootstrap.fw
export interface RenderResource {
    // 854 obf: bootstrap.fw._fui
    method_300(): number;

    // 854 obf: bootstrap.fw._kfe
    method_129(): void;

    // 854 obf: bootstrap.fw._kfg
    method_128(): void;

    // 854 obf: bootstrap.fw._kfh
    method_301(): number;

    // 854 obf: bootstrap.fw._jl
    method_302(): never;

    // 854 obf: bootstrap.fw._evd
    method_297(): number;

    // 854 obf: bootstrap.fw._boi
    method_298(): number;

    // 854 obf: bootstrap.fw._eiz
    method_299(): number;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434: number;
    // 854 obf: bootstrap.fw._ftn
    field_435: number;
    // 854 obf: bootstrap.fw._kfd
    field_436: boolean;
}

// 854 obf: bootstrap.fw

// 854 obf: bootstrap.fw.<init>
// 854 obf: bootstrap.fw
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_433 = undefined;
    if (RenderResourceTracker.method_293()) {
        this.field_433 = RenderResourceTracker.method_294(this);
    }
    this.field_434 = 0;
    this.field_435 = arg0;
    this.field_436 = false;
} as {
    // 854 obf: bootstrap.fw.<init>
    new (arg0: number): RenderResource;

    // 854 obf: bootstrap.fw.<init>
    (this: RenderResource, arg0: number): void;
    // 854 obf: bootstrap.fw.prototype
    prototype: Pick<
        RenderResource,
        'method_300' | 'method_129' | 'method_128' | 'method_301' | 'method_302' | 'method_297' | 'method_298' | 'method_299'
    >;
};
// 854 obf: bootstrap.fw
class RenderResourceMethods {
    // 854 obf: bootstrap.fw._fui
    method_300(this: RenderResource): number {
        return this.field_435;
    }

    // 854 obf: bootstrap.fw._kfe
    method_129(this: RenderResource): void {
        if (this.field_436) {
            throw new Error('1337 ');
        }
        this.field_434++;
    }

    // 854 obf: bootstrap.fw._kfg
    method_128(this: RenderResource): void {
        if (this.field_434 < 1) {
            throw new Error('1338 ');
        }
        this.field_434--;
        if (this.field_434 < 1) {
            this.method_302();
            this.field_436 = true;
            RenderResourceTracker.method_295(this.field_433!);
        }
    }

    // 854 obf: bootstrap.fw._kfh
    method_301(this: RenderResource): number {
        return this.field_434;
    }

    // 854 obf: bootstrap.fw._jl
    method_302(): never {
        throw new Error('1339 ');
    }

    // 854 obf: bootstrap.fw._evd
    method_297(): number {
        return 0;
    }

    // 854 obf: bootstrap.fw._boi
    method_298(): number {
        return 0;
    }

    // 854 obf: bootstrap.fw._eiz
    method_299(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
