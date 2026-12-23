// 858 bootstrap.bgv (module 559)
import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { PacketLong } from '../../bytepacking/Packet';
import type { QuickChatPhrase } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhrase';
import type { Entity } from '../../game/runetek5/scene/Entity';
import type { ClientScript, ScriptOperand } from '../../game/runetek5/script/ClientScript';
import type { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import type { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { ClanChannel } from '../logic/clans/ClanChannel';
import type { ClanSettings } from '../logic/clans/ClanSettings';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';

import type { GoSubFrame } from '../../game/runetek5/script/GoSubFrame';

export interface VarDomain {
    getVarValue(variable: unknown): unknown;
    getVarBitValue(variable: unknown): number;
    setVarValue?(variable: unknown, value: unknown): void;
    setVarBitValue?(variable: unknown, value: number): void;
}

/** The runner reuses these stacks across calls. Each gosub saves only the caller's locals and instruction pointer. */
export class ClientScriptState {
    script: ClientScript | null = null;
    dotCommand = false;
    instructions: ClientScriptOpCode[] | null = null;
    intOperands: Int32Array | null = null;
    objectOperands: ScriptOperand[] | null = null;
    commandPointer = -1;

    intLocals: number[];
    stringLocals: string[];
    longLocals: PacketLong[];

    readonly arraySize = new Int32Array(5);
    readonly arrayData = Array.from({ length: 5 }, () => new Int32Array(5000));

    readonly intStack = new Int32Array(1000);

    intStackPointer = 0;

    // The opcode determines whether a slot contains a string, coordinate or another game object.
    readonly objectStack = new Array<string | CoordFine | 0 | null>(1000);

    objectStackPointer = 0;

    // The opcode signature specifies the type stored in each shared stack slot.
    stringAt(index: number): string {
        return this.objectStack[index] as string;
    }

    popString(): string {
        return this.stringAt(--this.objectStackPointer);
    }

    popCoordFine(): CoordFine {
        return this.objectStack[--this.objectStackPointer] as CoordFine;
    }

    readonly longStack = new Array<PacketLong>(1000);

    longStackPointer = 0;
    gosubFrameCursor = 0;

    readonly gosubFrames = new Array<GoSubFrame>(50);

    readonly activeComponent: ActiveComponent;
    readonly dotActiveComponent: ActiveComponent;

    activeChatPhrase: QuickChatPhrase | null = null;
    activeClanSettings?: ClanSettings;
    activeClanChannel?: ClanChannel;
    activeEntity?: PlayerEntity | NPCEntity;
    activeLocation: Entity | null = null;

    readonly member8768: unknown = null;

    activeObjStack: Entity | null = null;
    hookDepth = 0;
    hookRequest?: HookRequest;

    readonly primaryVarDomains: VarDomain[] = [];
    readonly secondaryVarDomains: VarDomain[] = [];

    // Assigned by ScriptRunner when this state is checked out of the pool.
    triggerId?: number;
    recycle: () => void;

    constructor(interfaceManager: typeof InterfaceManager, script: ClientScript) {
        this.intLocals = new Array<number>(script.getIntLocalCount());
        this.stringLocals = new Array<string>(script.getStringLocalCount());
        this.longLocals = new Array<PacketLong>(script.getLongLocalCount());
        this.activeComponent = new ActiveComponent({ interfaceManager });
        this.dotActiveComponent = new ActiveComponent({ interfaceManager });
    }
}
