import { groupMembers } from './group-members.mjs';
import { groupSource } from './group-source.mjs';
import { groupUpdates } from './group-updates.mjs';
import { effectArrays } from './effect-arrays.mjs';
import { particleArrays } from './particle-arrays.mjs';
import { finishContracts } from './finish-contracts.mjs';

await finishContracts([groupMembers, groupSource, groupUpdates, effectArrays, particleArrays]);
