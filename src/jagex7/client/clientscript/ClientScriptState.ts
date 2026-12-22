// 858 bootstrap.bgv (module 559)
import type { PacketLong } from '../../bytepacking/Packet';
import type { QuickChatPhrase } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhrase';
import type { Entity } from '../../game/runetek5/scene/Entity';
import type { ClientScript } from '../../game/runetek5/script/ClientScript';
import type { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import type { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { ClanChannel } from '../logic/clans/ClanChannel';
import type { ClanSettings } from '../logic/clans/ClanSettings';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PathingEntity } from '../scene/entities/PathingEntity';

type Script = NonNullable<ReturnType<typeof ClientScript>>;

interface CallFrame {
    script: Script;
    commandPointer: number;
    intLocals: number[];
    stringLocals: string[];
    longLocals: PacketLong[];
}

interface VarDomain {
    getVarValue(variable: unknown): unknown;
    getVarBitValue(variable: unknown): number;
    setVarValue?(variable: unknown, value: unknown): void;
    setVarBitValue?(variable: unknown, value: number): void;
}

/** The runner reuses these stacks across calls. Each gosub saves only the caller's locals and instruction pointer. */
export class ClientScriptState {
    script: Script | null = null;
    dotCommand = false;
    instructions: ClientScriptOpCode[] | null = null;
    intOperands: Int32Array | null = null;
    objectOperands: ReturnType<Script['getObjectOperands']> | null = null;
    commandPointer = -1;

    intLocals: number[];
    stringLocals: string[];
    longLocals: PacketLong[];
    readonly arraySize = new Int32Array(5);
    readonly arrayData = Array.from({ length: 5 }, () => new Int32Array(5000));

    readonly intStack = new Int32Array(1000);
    intStackPointer = 0;
    // The opcode determines whether a slot contains a string, coordinate or another game object.
    readonly objectStack = new Array<any>(1000);
    objectStackPointer = 0;
    readonly longStack = new Array<PacketLong>(1000);
    longStackPointer = 0;
    gosubFrameCursor = 0;
    readonly gosubFrames = new Array<CallFrame>(50);

    readonly activeComponent: ActiveComponent;
    readonly dotActiveComponent: ActiveComponent;
    activeChatPhrase: ReturnType<typeof QuickChatPhrase> | null = null;
    activeClanSettings?: ReturnType<typeof ClanSettings>;
    activeClanChannel?: ReturnType<typeof ClanChannel>;
    activeEntity?: PathingEntity & Partial<NPCEntity>;
    activeLocation: Entity | null = null;
    member8768: unknown = null;
    activeObjStack: Entity | null = null;
    hookDepth = 0;
    hookRequest?: HookRequest;
    readonly primaryVarDomains: VarDomain[] = [];
    readonly secondaryVarDomains: VarDomain[] = [];

    // Assigned by ScriptRunner when this state is checked out of the pool.
    declare triggerId?: number;
    declare recycle: () => void;

    constructor(interfaceManager: typeof InterfaceManager, script: Script) {
        this.intLocals = new Array<number>(script.getIntLocalCount());
        this.stringLocals = new Array<string>(script.getStringLocalCount());
        this.longLocals = new Array<PacketLong>(script.getLongLocalCount());
        this.activeComponent = new ActiveComponent({ interfaceManager });
        this.dotActiveComponent = new ActiveComponent({ interfaceManager });
    }
}
