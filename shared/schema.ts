
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  // Profile
  capitalOrigin: text("capital_origin").notNull(),
  projectType: text("project_type").notNull(), // Greenfield, Nearshoring, Logistics Hub
  
  // Technical
  sector: text("sector").notNull(), // Pharma, Machinery, Plastics, Food, Tech
  certifications: text("certifications"), // GMP, ISO, etc.
  powerRequirement: text("power_requirement").notNull(), // Low, Medium, High
  surfaceArea: text("surface_area").notNull(),
  
  // Fiscal & Timeline
  fiscalRegime: text("fiscal_regime").notNull(), // Maquila, 60/90, Free Zone
  investmentRange: text("investment_range").notNull(),
  timeline: text("timeline").notNull(), // Immediate, 6-12m, Exploratory
  
  // Authority
  role: text("role").notNull(),
  linkedInUrl: text("linkedin_url").notNull(),
  email: text("email").notNull(), // Needed for the auto-response
  name: text("name").notNull(),   // Needed for the auto-response
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({ 
  id: true, 
  createdAt: true 
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
