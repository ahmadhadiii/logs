import { Injectable } from '@nestjs/common';
import type { Insertable, Updateable } from 'kysely';
import type { DB } from 'kysely-codegen';
import { db } from './database';

type UserRow = DB['User'];
type NewUser = Insertable<UserRow>;
type UserUpdate = Updateable<UserRow>;
type UserCriteria = { id?: number; username?: string };

@Injectable()
export class userrepository {
  findUserById(id: number) {
    return db
      .selectFrom('User')
      .where('id', '=', id)
      .selectAll()
      .executeTakeFirst();
  }

  findUsers(criteria: UserCriteria) {
    let query = db.selectFrom('User');

    if (criteria.id !== undefined) {
      query = query.where('id', '=', criteria.id); // Kysely queries are immutable.
    }

    if (criteria.username) {
      query = query.where('username', '=', criteria.username);
    }

    return query.selectAll().execute();
  }

  updateUser(id: number, updateWith: UserUpdate) {
    return db
      .updateTable('User')
      .set(updateWith)
      .where('id', '=', id)
      .execute();
  }

  createUser(person: NewUser) {
    return db
      .insertInto('User')
      .values(person)
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  deletePerson(id: number) {
    return db
      .deleteFrom('User')
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirst();
  }
}
