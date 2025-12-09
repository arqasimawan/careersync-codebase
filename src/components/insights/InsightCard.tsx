
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Calendar, Link, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export interface InsightProps {
  id: string;
  title: string;
  description: string;
  source: string;
  date: string;
  category: string;
  url?: string;
  imageSrc?: string;
  content?: string;
  relevance: number; // 1-10 scale
}

const InsightCard: React.FC<InsightProps> = ({
  id,
  title,
  description,
  source,
  date,
  category,
  url,
  imageSrc,
  content,
  relevance
}) => {
  const navigate = useNavigate();

  const handleReadClick = (e: React.MouseEvent) => {
    if (content) {
      e.preventDefault();
      navigate(`/student/insights/${id}`);
    }
  };

  return (
    <Card
      className="group flex flex-col h-full overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 rounded-xl cursor-pointer"
      onClick={handleReadClick}
    >
      <div className="relative h-48 w-full overflow-hidden">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-20" />
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="backdrop-blur-md bg-background/80 hover:bg-background/90 font-medium px-2 py-1 shadow-sm border border-border/20">
            {category}
          </Badge>
        </div>
      </div>

      <CardHeader className="p-4 pb-2 space-y-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
          <span className="flex items-center gap-1">
            <Link className="w-3 h-3" /> {source}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {date}
          </span>
        </div>
        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
      </CardHeader>

      <CardContent className="p-4 pt-1 flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {description}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 mt-auto border-t border-border/50 bg-muted/20">
        <div className="flex justify-between items-center w-full pt-3">
          <div className="flex items-center gap-1" title={`Relevance: ${relevance}/10`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${i < Math.round(relevance / 2) ? 'bg-primary' : 'bg-muted-foreground/30'}`}
              />
            ))}
          </div>

          <Button variant="ghost" size="sm" className="h-8 text-xs gap-1 hover:text-primary hover:bg-primary/5" onClick={(e) => {
            e.stopPropagation();
            handleReadClick(e);
          }}>
            {content ? (
              <>Read Article <BookOpen className="w-3 h-3" /></>
            ) : (
              <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                Read Source <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default InsightCard;
