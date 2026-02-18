
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"


export const posts = pgTable("posts", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    content: text("content").notNull(),
    createAt: timestamp("create_at").notNull(),
    updateAt: timestamp("update_at").notNull(),
})

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
})