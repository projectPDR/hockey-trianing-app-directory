import { mutation } from "./_generated/server";

export const updateExistingApps = mutation({
  args: {},
  handler: async (ctx) => {
    const apps = await ctx.db.query("apps").collect();
    
    const updates = [
      {
        title: "Hockey Skills Pro",
        actualPrice: "$29.99",
        downloadUrl: "https://apps.apple.com/app/hockey-skills-pro/id123456789"
      },
      {
        title: "Skate Master",
        actualPrice: "$9.99",
        downloadUrl: "https://play.google.com/store/apps/details?id=com.icetime.skatemaster"
      },
      {
        title: "Shot Accuracy Trainer",
        actualPrice: "$2.99",
        downloadUrl: "https://apps.apple.com/app/shot-accuracy-trainer/id987654321"
      },
      {
        title: "Hockey Fitness Coach",
        actualPrice: "$14.99/month",
        downloadUrl: "https://hockeyfitnesscoach.com/download"
      },
      {
        title: "Tactical Hockey Mind",
        actualPrice: "$49.99/year",
        downloadUrl: "https://tacticalhockeymind.com/app"
      },
      {
        title: "Goalie Training Hub",
        actualPrice: "$12.99",
        downloadUrl: "https://play.google.com/store/apps/details?id=com.netminder.goalietraining"
      },
      {
        title: "Stick Skills Daily",
        actualPrice: "Free",
        downloadUrl: "https://apps.apple.com/app/stick-skills-daily/id456789123"
      },
      {
        title: "Hockey Analytics Pro",
        actualPrice: "$99.99/year",
        downloadUrl: "https://hockeyanalyticspro.com/subscribe"
      },
      {
        title: "Youth Hockey Basics",
        actualPrice: "$4.99",
        downloadUrl: "https://apps.apple.com/app/youth-hockey-basics/id789123456"
      },
      {
        title: "Power Play Tactics",
        actualPrice: "$19.99",
        downloadUrl: "https://powerplaytactics.hockey/purchase"
      }
    ];

    let updatedCount = 0;
    
    for (const app of apps) {
      const updateData = updates.find(u => u.title === app.title);
      if (updateData && (!app.actualPrice || !app.downloadUrl)) {
        await ctx.db.patch(app._id, {
          actualPrice: updateData.actualPrice,
          downloadUrl: updateData.downloadUrl
        });
        updatedCount++;
      }
    }
    
    return { message: `Updated ${updatedCount} apps with pricing and download URLs` };
  },
});
