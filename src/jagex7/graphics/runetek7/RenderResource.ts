import { RenderResourceTracker } from './RenderResourceTracker';

// 858 obf: bootstrap.fh
export interface RenderResource {
    // 858 obf: bootstrap.fh._ftx
    getEntityType(): number;

    // 858 obf: bootstrap.fh._kfu
    incRefCount(): void;

    // 858 obf: bootstrap.fh._kfv
    decRefCount(): void;

    // 858 obf: bootstrap.fh._kfx
    getRefCount(): number;

    // 858 obf: bootstrap.fh._iv
    destroy(): never;

    // 858 obf: bootstrap.fh._eui
    getTexMemoryUsage(): number;

    // 858 obf: bootstrap.fh._bot
    getVboMemoryUsage(): number;

    // 858 obf: bootstrap.fh._eiq
    getFboMemoryUsage(): number;
    // 858 obf: bootstrap.fh._kfp
    trackerResourceID: number | undefined;
    // 858 obf: bootstrap.fh._kfr
    referenceCount: number;
    // 858 obf: bootstrap.fh._fta
    entityType: number;
    // 858 obf: bootstrap.fh._kfs
    destroyed: boolean;
}

// 858 obf: bootstrap.fh

// 858 obf: bootstrap.fh.<init>
// 858 obf: bootstrap.fh
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 858 obf: bootstrap.fh.<init>
    new (arg0: number): RenderResource;

    // 858 obf: bootstrap.fh.<init>
    (this: RenderResource, arg0: number): void;
    // 858 obf: bootstrap.fh.prototype
    prototype: Pick<
        RenderResource,
        | 'getEntityType'
        | 'incRefCount'
        | 'decRefCount'
        | 'getRefCount'
        | 'destroy'
        | 'getTexMemoryUsage'
        | 'getVboMemoryUsage'
        | 'getFboMemoryUsage'
    >;
};
// 858 obf: bootstrap.fh
class RenderResourceMethods {
    // 858 obf: bootstrap.fh._ftx
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 858 obf: bootstrap.fh._kfu
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('1201 ');
        }
        this.referenceCount++;
    }

    // 858 obf: bootstrap.fh._kfv
    decRefCount(this: RenderResource): void {
        if (this.referenceCount < 1) {
            throw new Error('1202 ');
        }
        this.referenceCount--;
        if (this.referenceCount < 1) {
            this.destroy();
            this.destroyed = true;
            RenderResourceTracker.deallocateResource(this.trackerResourceID!);
        }
    }

    // 858 obf: bootstrap.fh._kfx
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 858 obf: bootstrap.fh._iv
    destroy(): never {
        throw new Error('1203 ');
    }

    // 858 obf: bootstrap.fh._eui
    getTexMemoryUsage(): number {
        return 0;
    }

    // 858 obf: bootstrap.fh._bot
    getVboMemoryUsage(): number {
        return 0;
    }

    // 858 obf: bootstrap.fh._eiq
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
