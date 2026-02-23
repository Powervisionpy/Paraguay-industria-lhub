
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  // 1. Contact Information
  name: text("name").notNull(),
  role: text("role").notNull(),
  roleDetail: text("role_detail"), // For "Other (specify)"
  phone: text("phone").notNull(),
  email: text("email").notNull(),

  // 2. Company Information
  companyName: text("company_name").notNull(),
  headquartersCountry: text("headquarters_country").notNull(),
  website: text("website"),
  sector: text("sector").notNull(),
  sectorDetail: text("sector_detail"), // For "Others (specify)"
  productDescription: text("product_description").notNull(),

  // 3. Project in Paraguay
  knowsMaquila: text("knows_maquila").notNull(), // Yes, No, Basic notions
  investmentRange: text("investment_range").notNull(),
  timeline: text("timeline").notNull(),
  productionDestination: text("production_destination").notNull(),

  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({ 
  id: true, 
  createdAt: true 
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
