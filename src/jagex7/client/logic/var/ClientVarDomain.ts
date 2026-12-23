// 858 bootstrap.bgk (module 766)
import type { VarTypeList } from '../../../game/runetek5/config/vartype/VarTypeList';
import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { PacketLong } from '../../../bytepacking/Packet';
import type { VarType } from '../../../game/runetek5/config/vartype/VarType';
import type { VarBitType } from '../../../game/runetek5/config/vartype/bit/VarBitType';
import { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';

type VarValue = number | string | PacketLong;

export class ClientVarDomain {
    private readonly client: typeof Client;

    private variables: VarContainerSparse<VarValue>;
    private loaded: boolean[];
    private dirtyCount = 0;
    private dirty: boolean[] = [];
    private nextSendAt = -1;
    private pending: { id: number; value: VarValue }[] | undefined;
    private pendingIndex = 0;

    constructor(options: { client: typeof Client; configProvider: typeof ConfigProvider }) {
        this.client = options.client;
        this.member10303();
    }

    getVariables() {
        return this.variables;
    }

    getVarBitBase(variable: VarType): number {
        const value = this.getVarValue(variable);
        return typeof value === 'number' ? value : 0;
    }

    getVarBitValue(y: VarBitType) {
        return y.getVarbitValue(this.getVarBitBase(y.getBaseVar()));
    }

    setVarBitValue(A: VarBitType, z: number) {
        const baseVar = A.getBaseVar();
        this.setVarValue(baseVar, A.setVarbitValue(this.getVarBitBase(baseVar), z));
    }

    member10304() {
        this.pendingIndex = 0;
    }

    service() {
        let F: VarTypeList;

        if (Date.now() < this.nextSendAt) {
            return;
        }
        if (this.pending === undefined) {
            if (this.dirtyCount === 0) {
                return;
            }
            this.pending = new Array(this.dirtyCount);
            let D = 0;
            F = this.client.configProvider.getVarClientTypeList();
            for (const id in this.dirty) {
                if (this.dirty.hasOwnProperty(id)) {
                    this.pending[D++] = {
                        id: Number(id),
                        value: this.variables.getVariable(id)
                    };
                }
            }
            this.pendingIndex = 0;
            this.dirtyCount = 0;
            this.dirty = [];
        }
        if (this.pending !== undefined && this.pendingIndex < this.pending.length) {
            const connection = this.client.connectionManager.getConnection();
            if (connection !== undefined) {
                const C = connection.getQueuedBytes();
                if (C > 1200) {
                    return;
                }
                const z = connection.createGameMessage(ClientProt.STORE_SERVERPERM_VARCS);
                z.packet.p2(0);
                const E = z.packet.pos;
                z.packet.pos += 1;
                F = this.client.configProvider.getVarClientTypeList();
                while (this.pendingIndex < this.pending.length) {
                    const y = this.pending[this.pendingIndex];
                    if (C + z.packet.pos > 1500) {
                        break;
                    }
                    F.encodeValue(y, z.packet);
                    this.pendingIndex++;
                }
                z.packet.psize2(z.packet.pos - E);
                if (this.pendingIndex >= this.pending.length) {
                    z.packet.arr[E] = 1;
                } else {
                    z.packet.arr[E] = 0;
                }
                connection.sendClientMessage(z);
                this.nextSendAt = Date.now() + 1000;
            }
        }
    }

    member10088() {
        if (this.pending !== undefined && this.pendingIndex >= this.pending.length) {
            this.pending = undefined;
            this.pendingIndex = 0;
        }
    }

    member10303() {
        this.variables = new VarContainerSparse<VarValue>();
        this.loaded = [];
        this.dirtyCount = 0;
        this.dirty = [];
        this.nextSendAt = -1;
        this.pending = undefined;
    }

    getVarValue(y: VarType) {
        const z = y.getID();
        if (this.loaded[z] === undefined) {
            if (y.getLifetime() === VarLifetime.PERMANENT) {
                let item: string | number | null = localStorage.getItem(this.storageKey(z));
                if (item !== null) {
                    if (y.getScriptVarType().baseVarType === BaseVarType.INTEGER || y.getScriptVarType().baseVarType === BaseVarType.LONG) {
                        item = parseInt(item);
                    }
                    this.variables.setVarValue(y, item);
                }
            }
            this.loaded[z] = true;
        }
        return this.variables.getVarValue(y);
    }

    setVarValue(y: VarType, z: VarValue) {
        if (y.getLifetime() === VarLifetime.PERMANENT) {
            localStorage.setItem(this.storageKey(y.getID()), String(z));
        } else if (y.getLifetime() === VarLifetime.SERVERPERMANENT) {
            if (y.scriptVarType.baseVarType === BaseVarType.STRING) {
                if (typeof z === 'string' && z.length > 80) {
                    z = z.substring(0, 80);
                }
            }
            if (!this.dirty[y.getID()] && this.variables.getVarValue(y) !== z) {
                this.dirtyCount++;
                this.dirty[y.getID()] = true;
            }
        }
        this.variables.setVarValue(y, z);
    }

    private storageKey(y: number) {
        return LocalStoragePath.resolve('vt') + VarDomainType.CLIENT.serialID + '.' + y;
    }
}
