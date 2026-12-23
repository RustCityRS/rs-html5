// 858 f.dby, g.fta, h.fvn, bootstrap.ly (module 182)
/** Unordered list. Removing the current item moves the last item into its slot. */
export class IndexedList<T = unknown> {
    readonly data: (T | undefined)[];

    size = 0;

    private iteratorCursor = 0;

    constructor(capacity = 10) {
        this.data = new Array<T>(capacity);
    }

    member2038(value: T): void {
        this.data[this.size++] = value;
    }

    removeItem(value: T): T | undefined {
        for (let index = 0; index < this.size; index++) {
            if (value === this.data[index]) {
                return this.removeAt(index);
            }
        }
        return undefined;
    }

    getSize(): number {
        return this.size;
    }

    getFirst(): T | undefined {
        this.iteratorCursor = 0;
        return this.getNext();
    }

    getNext(): T | undefined {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }

    remove(_unused?: unknown): T | undefined {
        return this.removeAt(--this.iteratorCursor);
    }

    private removeAt(index: number): T | undefined {
        const value = this.data[index];
        const last = --this.size;
        this.data[index] = this.data[last];
        this.data[last] = undefined;
        return value;
    }

    reset(): void {
        this.data.fill(undefined, 0, this.size);
        this.size = 0;
        this.iteratorCursor = 0;
    }
}
