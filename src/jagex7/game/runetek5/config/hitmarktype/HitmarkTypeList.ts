// 858 bootstrap.rc (module 773)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { SpriteConfigTypeList } from '../SpriteConfigTypeList';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { HitmarkType } from './HitmarkType';

export class HitmarkTypeList extends SpriteConfigTypeList<HitmarkType> {
    readonly configProvider: typeof ConfigProvider;
    readonly varValueProvider: PlayerVarDomain | null;

    constructor(client: {
        js5ResourceProvider: typeof Js5ResourceProvider;
        configProvider: typeof ConfigProvider;
        varValueProvider: PlayerVarDomain | null;
    }) {
        super(client.js5ResourceProvider, Js5ConfigGroup.HITMARKTYPE, 64, 20);
        this.configProvider = client.configProvider;
        this.varValueProvider = client.varValueProvider;
    }

    protected createType(id: number): HitmarkType {
        return new HitmarkType(id, this);
    }
}
