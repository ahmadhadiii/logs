import { Injectable } from '@nestjs/common';
import type { Insertable, Updateable } from 'kysely';
import type { DB } from 'sql/types';
import { db } from './database';
import { LoggerModule } from './logger/logger.module';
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

  findUserByEmail(email: string) {
    return db
      .selectFrom('User')
      .where('email', '=', email)
      .selectAll()
      .orderBy('id', 'desc')
      .executeTakeFirst();
  }
  findUsers(criteria: UserCriteria) {
    let query = db.selectFrom('User');

    if (criteria.id !== undefined) {
      query = query.where('id', '=', criteria.id); // Kysely queries are immutable.
    }

    if (criteria.username) {
      query = query.where('Username', '=', criteria.username);
    }

    return query.selectAll().execute();
  }

  setEmailOtp(userId: number, otpToken: number, otpExpiresAt: Date) {
    return db
      .updateTable('User')
      .set({
        otptoken: otpToken,
        otpexpiresat: otpExpiresAt,
      })
      .where('id', '=', userId)
      .returningAll()
      .executeTakeFirst();
  }

  clearEmailOtp(userId: number) {
    return db
      .updateTable('User')
      .set({
        otptoken: null,
        otpexpiresat: null,
      })
      .where('id', '=', userId)
      .returningAll()
      .executeTakeFirst();
  }

  updateUser(id: number, updateWith: UserUpdate) {
    return db
      .updateTable('User')
      .set(updateWith)
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirst();
  }

  findUserByOtp(otpToken: number) {
    return db
      .selectFrom('User')
      .where('otptoken', '=', otpToken)
      .selectAll()
      .executeTakeFirst();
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
