import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  apps: defineTable({
    title: v.string(),
    creator: v.string(),
    publisher: v.string(),
    description: v.string(),
    focusAreas: v.array(v.string()),
    platforms: v.array(v.string()),
    priceTier: v.string(),
    actualPrice: v.optional(v.string()), // e.g., "Free", "$4.99", "$19.99/month"
    skillLevels: v.array(v.string()),
    publicSentiment: v.number(), // 1-5 rating
    editorsReview: v.string(),
    imageUrl: v.optional(v.string()),
    downloadUrl: v.optional(v.string()), // Legacy field, kept for backward compatibility
    iosDownloadUrl: v.optional(v.string()),
    androidDownloadUrl: v.optional(v.string()),
    websiteUrl: v.optional(v.string()),
    submittedBy: v.optional(v.string()),
    approved: v.optional(v.boolean()),
  })
    .index("by_focus_area", ["focusAreas"])
    .index("by_platform", ["platforms"])
    .index("by_price_tier", ["priceTier"])
    .index("by_skill_level", ["skillLevels"])
    .index("by_approved", ["approved"]),

  newsletterSignups: defineTable({
    email: v.string(),
    signupSource: v.string(), // e.g., "app_download_ios", "app_download_android", "website_visit"
    appId: v.optional(v.id("apps")),
    appTitle: v.optional(v.string()),
  })
    .index("by_email", ["email"]),

  submissions: defineTable({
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
    status: v.string(), // "pending", "approved", "rejected"
  })
    .index("by_status", ["status"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
