import { Link } from "react-router-dom";
import { Doc } from "../../convex/_generated/dataModel";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AppCardProps {
  app: Doc<"apps">;
}

export default function AppCard({ app }: AppCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm ${
          i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <Link to={`/app/${app._id}`} className="group">
      <Card className="overflow-hidden transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="group-hover:text-primary transition-colors">
            {app.title}
          </CardTitle>
          <CardDescription className="line-clamp-2">
            {app.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center">
            {renderStars(app.publicSentiment)}
            <span className="ml-2 text-sm text-muted-foreground">
              {app.publicSentiment.toFixed(1)}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {app.focusAreas.slice(0, 2).map((area) => (
              <Badge key={area} variant="secondary" className="text-xs">
                {area}
              </Badge>
            ))}
            {app.focusAreas.length > 2 && (
              <span className="text-xs text-muted-foreground">
                +{app.focusAreas.length - 2} more
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between">
          <div className="flex gap-2">
            {app.platforms.map((platform) => (
              <Badge key={platform} variant="outline" className="text-xs">
                {platform}
              </Badge>
            ))}
          </div>
          <div className="text-right">
            {app.actualPrice && (
              <div className="text-sm font-semibold">
                {app.actualPrice}
              </div>
            )}
            {app.actualPrice !== "Free" && (
              <span className={`text-xs font-medium ${
                app.priceTier === 'budget' ? 'text-green-600' :
                app.priceTier === 'mid' ? 'text-yellow-600' : 'text-purple-600'
              }`}>
                {app.priceTier === 'budget' ? '$' : app.priceTier === 'mid' ? '$$' : '$$$'}
              </span>
            )}
            {app.actualPrice === "Free" && (
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                FREE
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
