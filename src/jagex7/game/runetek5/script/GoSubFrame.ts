// 858 bootstrap.mu (module 449)
import type { ClientScriptState } from '../../../client/clientscript/ClientScriptState';
import type { PacketLong } from '../../../bytepacking/Packet';
import type { ClientScript } from './ClientScript';

export class GoSubFrame {
    readonly script: ClientScript;
    readonly commandPointer: number;
    readonly intLocals: number[];
    readonly stringLocals: string[];
    readonly longLocals: PacketLong[];

    constructor(state: ClientScriptState) {
        this.script = state.script!;
        this.commandPointer = state.commandPointer;
        this.intLocals = state.intLocals;
        this.stringLocals = state.stringLocals;
        this.longLocals = state.longLocals;
    }
}
