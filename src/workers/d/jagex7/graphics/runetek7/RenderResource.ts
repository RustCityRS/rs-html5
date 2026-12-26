import { RenderResourceTracker } from './RenderResourceTracker';

// 831 obf: d.eam
export interface RenderResource {
    // 831 obf: d.eam._hre
    getEntityType(): number;

    // 831 obf: d.eam._qcr
    incRefCount(): void;

    // 831 obf: d.eam._qcs
    decRefCount(): void;

    // 831 obf: d.eam._qct
    getRefCount(): number;

    // 831 obf: d.eam._kb
    destroy(): never;

    // 831 obf: d.eam._gxd
    getTexMemoryUsage(): number;

    // 831 obf: d.eam._cak
    getVboMemoryUsage(): number;

    // 831 obf: d.eam._kp
    getFboMemoryUsage(): number;
    // 831 obf: d.eam._qco
    trackerResourceID: number | undefined;
    // 831 obf: d.eam._qcp
    referenceCount: number;
    // 831 obf: d.eam._hqj
    entityType: number;
    // 831 obf: d.eam._llj
    destroyed: boolean;
}

// 831 obf: d.eam

// 831 obf: d.eam.<init>
// 831 obf: d.eam
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 831 obf: d.eam.<init>
    new (arg0: number): RenderResource;

    // 831 obf: d.eam.<init>
    (this: RenderResource, arg0: number): void;
    // 831 obf: d.eam.prototype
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
// 831 obf: d.eam
class RenderResourceMethods {
    // 831 obf: d.eam._hre
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 831 obf: d.eam._qcr
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('2054 ');
        }
        this.referenceCount++;
    }

    // 831 obf: d.eam._qcs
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

    // 831 obf: d.eam._qct
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 831 obf: d.eam._kb
    destroy(): never {
        throw new Error('2056 ');
    }

    // 831 obf: d.eam._gxd
    getTexMemoryUsage(): number {
        return 0;
    }

    // 831 obf: d.eam._cak
    getVboMemoryUsage(): number {
        return 0;
    }

    // 831 obf: d.eam._kp
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
