import { db } from "./src/prisma/db";


await db.orm.public.User.create({
  name: "John Dough",
  email: `john-${Math.random()}@example.com`,
});

// count the users
const { count } = await db.orm.public.User.aggregate(a => ({ count: a.count() }));
console.log(`There are ${count} users in the database.`);

await db.close();