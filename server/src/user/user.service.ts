import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import UserAcc from './user.entity';
import UserGroup from './userGroup/userGroup.entity';
import UserGroupMembers from './userGroups_members/userGroups_members.entity';

@Injectable()
export class UserService {
  private readonly logger: any;

  constructor(
    @InjectModel(UserAcc)
    private userModel: typeof UserAcc,
    @InjectModel(UserGroup)
    private userGroupModel: typeof UserGroup,
    @InjectModel(UserGroupMembers)
    private userGroupMemberModel: typeof UserGroupMembers,
    private readonly configService: ConfigService,
  ) {}

  async getUsers() {
    return await this.userModel.findAll({
      include: [UserGroup],
      where: { active: true },
      order: [['acc', 'ASC']],
    });
  }

  async getGroups() {
    return await this.userGroupModel.findAll({
      include: [UserGroupMembers],
      order: [['title', 'ASC']],
    });
  }

  async getUserWithGroup(id: number) {
    let userRes = await this.userModel.findOne({
      where: {
        id,
      },
      include: [
        {
          model: UserGroupMembers,
        },
      ],
    });
    if (!userRes) {
      return undefined;
    }
    let user = userRes.get({ plain: true });
    // @ts-ignore
    return user;
  }

  async getUserGroup(id: number) {
    const group = await this.userGroupModel.findOne({
      where: {
        id,
      },
      include: [
        {
          model: UserGroupMembers,
          include: [
            {
              model: UserAcc,
            },
          ],
        },
      ],
    });
    if (!group) {
      return undefined;
    }
    const serializedGroup = {
      ...group.dataValues,
      members: group.dataValues.members.map((m) => m.dataValues.userAcc),
    };
    return serializedGroup;
  }

  async getUserForGroupController(id: number) {
    const user = await this.userModel.findOne({
      include: [UserGroup],
    });

    const groups = await this.userGroupModel.findAll({});

    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (!groups) {
      throw new NotFoundException('Groups not found');
    }
    return { user, groups };
  }

  async getGroupForGroupController(id: number) {
    const group = await this.userGroupModel.findOne({
      where: { id },
      include: [{ model: UserAcc }],
      order: [['title', 'ASC']],
    });
    if (!group) {
      throw new NotFoundException('Group not found');
    }
    const users = await this.userModel.findAll({
      where: { active: true },
      order: [['acc', 'ASC']],
    });
    return { group, users };
  }

  async toggleUserGroupMembership(
    userId: number,
    groupId: number,
  ): Promise<{ success: boolean; message: string }> {
    const user = await this.userModel.findByPk(userId);
    const group = await this.userGroupModel.findByPk(groupId);
    if (!user || !group) {
      throw new NotFoundException('User or group not found');
    }
    const membership = await this.userGroupMemberModel.findOne({
      where: {
        useraccsId: userId,
        usergroupId: groupId,
      },
    });
    if (membership) {
      await membership.destroy();
      return { success: true, message: 'User removed from group' };
    }
    await this.userGroupMemberModel.create({
      useraccsId: userId,
      usergroupId: groupId,
    });
    return { success: true, message: 'User added to group' };
  }
}
