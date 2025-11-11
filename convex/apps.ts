import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const listApps = query({
  args: {
    focusArea: v.optional(v.string()),
    platform: v.optional(v.string()),
    priceTier: v.optional(v.string()),
    skillLevel: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let query = ctx.db.query("apps").withIndex("by_approved", (q) => q.eq("approved", true));
    
    const apps = await query.collect();
    
    // Filter apps based on criteria
    return apps.filter(app => {
      if (args.focusArea && !app.focusAreas.includes(args.focusArea)) return false;
      if (args.platform && !app.platforms.includes(args.platform)) return false;
      if (args.priceTier && app.priceTier !== args.priceTier) return false;
      if (args.skillLevel && !app.skillLevels.includes(args.skillLevel)) return false;
      return true;
    });
  },
});

export const getApp = query({
  args: { id: v.id("apps") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});


export const getAppsByCategory = query({
  args: {
    category: v.string(),
    value: v.string(),
  },
  handler: async (ctx, args) => {
    const apps = await ctx.db
      .query("apps")
      .withIndex("by_approved", (q) => q.eq("approved", true))
      .collect();
    
    return apps.filter(app => {
      switch (args.category) {
        case "focusArea":
          return app.focusAreas.includes(args.value);
        case "platform":
          return app.platforms.includes(args.value);
        case "priceTier":
          return app.priceTier === args.value;
        case "skillLevel":
          return app.skillLevels.includes(args.value);
        default:
          return false;
      }
    });
  },
});

export const submitApp = mutation({
  args: {
    title: v.string(),
    creator: v.string(),
    publisher: v.string(),
    description: v.string(),
    focusAreas: v.array(v.string()),
    platforms: v.array(v.string()),
    priceTier: v.string(),
    actualPrice: v.optional(v.string()),
    skillLevels: v.array(v.string()),
    downloadUrl: v.optional(v.string()),
    websiteUrl: v.optional(v.string()),
    submitterEmail: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("submissions", {
      ...args,
      status: "pending",
    });
  },
});

export const searchApps = query({
  args: { searchTerm: v.string() },
  handler: async (ctx, args) => {
    const apps = await ctx.db
      .query("apps")
      .withIndex("by_approved", (q) => q.eq("approved", true))
      .collect();
    
    const searchLower = args.searchTerm.toLowerCase();
    return apps.filter(app => 
      app.title.toLowerCase().includes(searchLower) ||
      app.creator.toLowerCase().includes(searchLower) ||
      app.description.toLowerCase().includes(searchLower) ||
      app.focusAreas.some(area => area.toLowerCase().includes(searchLower))
    );
  },
});
