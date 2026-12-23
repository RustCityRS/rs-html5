// 858 bootstrap.gd (module 549)
import type { Component } from '../config/iftype/Component';
import type { ComponentHook } from '../config/iftype/componentproperties/HookProperties';

export class HookRequest {
    readonly mouseEvent: boolean = false;
    readonly component: Component | null;
    readonly dropTarget: Component | null;
    readonly mouseX: number;
    readonly mouseY: number;
    readonly keyCode: number;
    readonly keyChar: number;
    readonly keyValue: number;
    readonly keyModifiers: number;
    readonly opIndex: number;
    readonly opBase: string;
    readonly hook: ComponentHook;
    readonly triggerId: number;
    readonly hookDepth: number;

    cancelled = false;

    constructor(
        hook: ComponentHook,
        triggerId: number,
        component?: Component | null,
        dropTarget?: Component | null,
        mouseX?: number,
        mouseY?: number,
        mouseEvent?: boolean,
        keyCode?: number,
        keyChar?: number,
        opIndex?: number,
        opBase?: string,
        hookDepth?: number,
        keyValue?: number,
        keyModifiers?: number
    ) {
        if (component !== undefined && mouseX !== undefined && mouseY !== undefined && mouseEvent !== undefined) {
            this.component = component;
            this.dropTarget = dropTarget ?? null;
            this.mouseX = mouseX;
            this.mouseY = mouseY;
            this.mouseEvent = mouseEvent;
        } else if (component !== undefined && keyCode !== undefined && keyChar !== undefined) {
            this.component = component;
            this.dropTarget = null;
            this.keyCode = keyCode;
            this.keyChar = keyChar;
        } else if (component !== undefined && keyValue !== undefined && keyModifiers !== undefined) {
            this.component = component;
            this.keyValue = keyValue;
            this.keyModifiers = keyModifiers;
        } else if (component !== undefined && opIndex !== undefined && opBase !== undefined) {
            this.component = component;
            this.dropTarget = null;
            this.opIndex = opIndex;
            this.opBase = opBase;
        } else if (component !== undefined && dropTarget !== undefined) {
            this.component = component;
            this.dropTarget = dropTarget;
        } else if (component !== undefined) {
            this.component = component;
            this.dropTarget = null;
        }
        this.hook = hook;
        this.triggerId = triggerId;
        this.hookDepth = hookDepth;
    }

    cancel(): void {
        this.cancelled = true;
    }

    getTriggerId(): number {
        return this.triggerId;
    }
}
