// 858 bootstrap.bio (module 537)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { SpriteConfigTypeList } from '../SpriteConfigTypeList';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { MSIType } from './MSIType';

export class MSITypeList extends SpriteConfigTypeList<MSIType> {
    constructor(resources: typeof Js5ResourceProvider) {
        super(resources, Js5ConfigGroup.MSITYPE, 2048, 256);
    }

    protected createType(id: number): MSIType {
        return new MSIType(id, this);
    }
}
