// 858 bootstrap.bjh (module 696)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { SpriteConfigTypeList } from '../SpriteConfigTypeList';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { HeadbarType } from './HeadbarType';

export class HeadbarTypeList extends SpriteConfigTypeList<HeadbarType> {
    constructor(resources: typeof Js5ResourceProvider) {
        super(resources, Js5ConfigGroup.HEADBARTYPE, 64, 20);
    }

    protected createType(id: number): HeadbarType {
        return new HeadbarType(id, this);
    }
}
