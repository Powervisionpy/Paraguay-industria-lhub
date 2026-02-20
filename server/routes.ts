
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.leads.create.path, async (req, res) => {
    try {
      const input = api.leads.create.input.parse(req.body);
      const lead = await storage.createLead(input);
      
      // MOCK EMAIL SENDING
      console.log(`[EMAIL MOCK] Sending 'Project Assessment' email to ${lead.email} (${lead.name})`);
      console.log(`[EMAIL MOCK] Subject: Project Assessment: ${lead.companyName} - Paraguay Industrial Hub`);
      console.log(`[EMAIL MOCK] Body: Estimado ${lead.name}, hemos recibido el perfil de inversión para ${lead.companyName}...`);

      res.status(201).json(lead);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
