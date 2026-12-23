// 858 bootstrap.cbl (module 746)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { SpriteConfigTypeList } from '../SpriteConfigTypeList';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { MapElementType } from './MapElementType';

export class MapElementTypeList extends SpriteConfigTypeList<MapElementType> {
    readonly configProvider: typeof ConfigProvider;
    readonly varValueProvider: PlayerVarDomain | null;

    constructor(client: {
        js5ResourceProvider: typeof Js5ResourceProvider;
        configProvider: typeof ConfigProvider;
        varValueProvider: PlayerVarDomain | null;
    }) {
        super(client.js5ResourceProvider, Js5ConfigGroup.MELTYPE, 2048, 256);
        this.configProvider = client.configProvider;
        this.varValueProvider = client.varValueProvider;
    }

    protected createType(id: number): MapElementType {
        return new MapElementType(id, this);
    }
}
