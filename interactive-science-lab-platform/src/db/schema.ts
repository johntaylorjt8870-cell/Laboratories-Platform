import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

/** الصفوف: السابع، الثامن، التاسع */
export const grades = pgTable("grades", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  ordinal: text("ordinal").notNull(),
  number: integer("number").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

/** المواد: فيزياء / كيمياء ضمن كل صف */
export const subjects = pgTable(
  "subjects",
  {
    id: serial("id").primaryKey(),
    gradeId: integer("grade_id")
      .notNull()
      .references(() => grades.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull().default(""),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [unique("subjects_grade_slug_unique").on(t.gradeId, t.slug)],
);

/** المخابر: تُضاف لاحقاً من صاحب المنصة. status = soon | ready */
export const labs = pgTable(
  "labs",
  {
    id: serial("id").primaryKey(),
    subjectId: integer("subject_id")
      .notNull()
      .references(() => subjects.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull().default(""),
    status: text("status").notNull().default("soon"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [unique("labs_subject_slug_unique").on(t.subjectId, t.slug)],
);

export type Grade = typeof grades.$inferSelect;
export type Subject = typeof subjects.$inferSelect;
export type Lab = typeof labs.$inferSelect;
