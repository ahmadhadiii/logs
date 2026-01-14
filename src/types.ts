import type { Insertable, Selectable, Updateable } from 'kysely';
import type { DB, Role } from 'kysely-codegen';

export type User = Selectable<DB['User']>;
export type NewUser = Insertable<DB['User']>;
export type UserUpdate = Updateable<DB['User']>;

export type Blog = Selectable<DB['Blog']>;
export type NewBlog = Insertable<DB['Blog']>;
export type BlogUpdate = Updateable<DB['Blog']>;

export type Database = DB;
export type { Role };
