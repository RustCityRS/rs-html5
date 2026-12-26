import { RenderResourceTracker } from './RenderResourceTracker';

// 854 obf: f.eam
export interface RenderResource {
    // 854 obf: f.eam._hre
    getEntityType(): number;

    // 854 obf: f.eam._qcr
    incRefCount(): void;

    // 854 obf: f.eam._qcs
    decRefCount(): void;

    // 854 obf: f.eam._qct
    getRefCount(): number;

    // 854 obf: f.eam._kb
    destroy(): never;

    // 854 obf: f.eam._gxd
    getTexMemoryUsage(): number;

    // 854 obf: f.eam._cak
    getVboMemoryUsage(): number;

    // 854 obf: f.eam._kp
    getFboMemoryUsage(): number;
    // 854 obf: f.eam._qco
    trackerResourceID: number | undefined;
    // 854 obf: f.eam._qcp
    referenceCount: number;
    // 854 obf: f.eam._hqj
    entityType: number;
    // 854 obf: f.eam._llj
    destroyed: boolean;
}

// 854 obf: f.eam

// 854 obf: f.eam.<init>
// 854 obf: f.eam
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 854 obf: f.eam.<init>
    new (arg0: number): RenderResource;

    // 854 obf: f.eam.<init>
    (this: RenderResource, arg0: number): void;
    // 854 obf: f.eam.prototype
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
// 854 obf: f.eam
class RenderResourceMethods {
    // 854 obf: f.eam._hre
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 854 obf: f.eam._qcr
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('2054 ');
        }
        this.referenceCount++;
    }

    // 854 obf: f.eam._qcs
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

    // 854 obf: f.eam._qct
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 854 obf: f.eam._kb
    destroy(): never {
        throw new Error('2056 ');
    }

    // 854 obf: f.eam._gxd
    getTexMemoryUsage(): number {
        return 0;
    }

    // 854 obf: f.eam._cak
    getVboMemoryUsage(): number {
        return 0;
    }

    // 854 obf: f.eam._kp
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
