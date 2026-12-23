// 858 f.dnn, g.eyq, bootstrap.uf (module 92)
import type { ClientPreferences } from './ClientOptions';

export abstract class ClientOption {
    readonly options: ClientPreferences;

    value: number;

    constructor(options: ClientPreferences, stored?: number) {
        this.options = options;
        this.value = stored === undefined || Number.isNaN(stored) ? this.getDefaultValue() : stored;
    }

    getValue(): number {
        return this.value;
    }

    setValue(renderer: unknown, effects: unknown, value: number): void {
        this.value = value;
        this.applyValue(renderer, effects);
    }

    applyValue(renderer: unknown, effects: unknown): void {}

    isSupported(renderer: unknown): boolean {
        return true;
    }

    abstract getDefaultValue(): number;
}
