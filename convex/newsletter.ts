import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const signupNewsletter = mutation({
  args: {
    email: v.string(),
    signupSource: v.string(),
    appId: v.optional(v.id("apps")),
    appTitle: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if email already exists
    const existing = await ctx.db
      .query("newsletterSignups")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (existing) {
      // Email already exists, just return success
      return { success: true, message: "Already subscribed" };
    }

    // Insert new signup
    await ctx.db.insert("newsletterSignups", {
      email: args.email,
      signupSource: args.signupSource,
      appId: args.appId,
      appTitle: args.appTitle,
    });

    return { success: true, message: "Successfully subscribed to newsletter" };
  },
});
