// 858 bootstrap.kp (module 426)
/** Component event permissions carried in the 24-bit interface mask. */
export class ServerActiveProperties {
    readonly eventField: number;
    readonly targetParam: number;

    constructor({ eventField, targetParam }: { eventField: number; targetParam: number }) {
        if (eventField === undefined || targetParam === undefined) throw new Error('1046 ');
        this.eventField = eventField;
        this.targetParam = targetParam;
    }

    getEventField(): number {
        return this.eventField;
    }
    getTargetParamId(): number {
        return this.targetParam;
    }
    hasEvents(): boolean {
        return this.eventField !== 0;
    }
    canResume(): boolean {
        return (this.eventField & 1) !== 0;
    }
    isOpEnabled(index: number): boolean {
        return ((this.eventField >> (index + 1)) & 1) !== 0;
    }
    getOpMask(): number {
        return (this.eventField >> 1) & 0x3ff;
    }
    getTargetMask(): number {
        return (this.eventField >> 11) & 0x7f;
    }
    serverDraggable(): number {
        return (this.eventField >> 18) & 7;
    }
    isDragTarget(): boolean {
        return (this.eventField & (1 << 21)) !== 0;
    }
    canTarget(): boolean {
        return (this.eventField & (1 << 22)) !== 0;
    }
    isCrmTarget(): boolean {
        return (this.eventField & (1 << 23)) !== 0;
    }
}
