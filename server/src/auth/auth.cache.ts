import NodeCache from 'node-cache';
import { Angestellter } from 'src/angestellter/entity/angestellter.entity';
import UserAcc from 'src/user/user.entity';
import UserGroup from 'src/user/userGroup/userGroup.entity';
import UserGroupMembers from 'src/user/userGroups_members/userGroups_members.entity';

const authCache = new NodeCache({ stdTTL: 30 }); // 10 seconds TTL

export async function getUserFromCache(
  userId: number,
): Promise<UserAcc | undefined> {
  const cached = authCache.get(userId.toString()) as UserAcc | undefined;
  if (cached) return cached;

  let userResult = await UserAcc.findOne({
    where: {
      id: userId,
    },
    include: [
      {
        model: Angestellter,
        attributes: ['vorname', 'name'],
      },
      {
        model: UserGroupMembers,
        include: [
          {
            model: UserGroup,
          },
        ],
      },
    ],
  });
  const user = userResult?.get({ plain: true });
  if (user) authCache.set(userId.toString(), user);

  return user;
}
