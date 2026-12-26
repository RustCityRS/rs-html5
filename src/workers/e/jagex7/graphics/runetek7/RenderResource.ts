import { RenderResourceTracker } from './RenderResourceTracker';

// 822 obf: e.eam
export interface RenderResource {
    // 822 obf: e.eam._hre
    getEntityType(): number;

    // 822 obf: e.eam._qcr
    incRefCount(): void;

    // 822 obf: e.eam._qcs
    decRefCount(): void;

    // 822 obf: e.eam._qct
    getRefCount(): number;

    // 822 obf: e.eam._kb
    destroy(): never;

    // 822 obf: e.eam._gxd
    getTexMemoryUsage(): number;

    // 822 obf: e.eam._cak
    getVboMemoryUsage(): number;

    // 822 obf: e.eam._kp
    getFboMemoryUsage(): number;
    // 822 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 822 obf: e.eam._qcp
    referenceCount: number;
    // 822 obf: e.eam._hqj
    entityType: number;
    // 822 obf: e.eam._llj
    destroyed: boolean;
}

// 822 obf: e.eam

// 822 obf: e.eam.<init>
// 822 obf: e.eam
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 822 obf: e.eam.<init>
    new (arg0: number): RenderResource;

    // 822 obf: e.eam.<init>
    (this: RenderResource, arg0: number): void;
    // 822 obf: e.eam.prototype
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
// 822 obf: e.eam
class RenderResourceMethods {
    // 822 obf: e.eam._hre
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 822 obf: e.eam._qcr
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('2054 ');
        }
        this.referenceCount++;
    }

    // 822 obf: e.eam._qcs
    decRefCount(this: RenderResource): void {
        if (this.referenceCount < 1) {
            throw new Error('2055 ');
        }
        this.referenceCount--;
        if (this.referenceCount < 1) {
            this.destroy();
            this.destroyed = true;
            RenderResourceTracker.deallocateResource(this.trackerResourceID!);
        }
    }

    // 822 obf: e.eam._qct
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 822 obf: e.eam._kb
    destroy(): never {
        throw new Error('2056 ');
    }

    // 822 obf: e.eam._gxd
    getTexMemoryUsage(): number {
        return 0;
    }

    // 822 obf: e.eam._cak
    getVboMemoryUsage(): number {
        return 0;
    }

    // 822 obf: e.eam._kp
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
