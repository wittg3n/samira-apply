
import Link from "next/link";
import type { Formation } from "@/app/types/formation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { University, MapPin, Tag, ArrowRight } from "lucide-react";

interface FormationCardProps {
  formation: Formation;
}

export function FormationCard({ formation }: FormationCardProps) {
  return (
    <Card className="flex flex-col h-full bg-card hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{formation.title}</CardTitle>
        <CardDescription className="text-sm">{formation.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-start space-x-2 text-sm text-muted-foreground">
          <University className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
          <span>{formation.university}</span>
        </div>
        <div className="flex items-start space-x-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
          <span>{formation.locations.join(", ")}</span>
        </div>
        
        {formation.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {formation.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-normal">
                <Tag className="h-3 w-3 mr-1"/>
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {formation.badges.length > 0 && (
            <div className="flex flex-wrap gap-2">
                {formation.badges.map((badge) => (
                    <Badge key={badge} variant="outline" className="text-xs text-muted-foreground font-light border-accent/50">
                        {badge}
                    </Badge>
                ))}
            </div>
        )}
      </CardContent>
      <CardFooter className="mt-auto pt-4 border-t">
        <Button asChild className="w-full" variant="ghost">
          <Link href={formation.link}>
            Voir la formation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
