
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  // 1. Información de Contacto
  name: text("name").notNull(),
  role: text("role").notNull(),
  roleDetail: text("role_detail"), // Para "Otro (especificar)"
  phone: text("phone").notNull(),
  email: text("email").notNull(),

  // 2. Información de la Empresa
  companyName: text("company_name").notNull(),
  headquartersCountry: text("headquarters_country").notNull(),
  website: text("website"),
  sector: text("sector").notNull(),
  sectorDetail: text("sector_detail"), // Para "Otros (especificar)"
  productDescription: text("product_description").notNull(),

  // 3. Proyecto en Paraguay
  knowsMaquila: text("knows_maquila").notNull(), // Sí, No, Nociones básicas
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
