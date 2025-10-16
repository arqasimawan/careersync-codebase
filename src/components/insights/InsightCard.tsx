
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

export interface InsightProps {
  id: string;
  title: string;
  description: string;
  source: string;
  date: string;
  category: string;
  url?: string;
  imageSrc?: string;
  relevance: number; // 1-10 scale
}

const InsightCard: React.FC<InsightProps> = ({
  title,
  description,
  source,
  date,
  category,
  url,
  imageSrc,
  relevance
}) => {
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Badge>{category}</Badge>
        </div>
        <CardDescription className="flex justify-between">
          <span>{source}</span>
          <span>{date}</span>
        </CardDescription>
      </CardHeader>
      
      {imageSrc && (
        <div className="px-6">
          <div className="h-40 rounded-md overflow-hidden bg-muted">
            <img 
              src={imageSrc} 
              alt={title} 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      )}
      
      <CardContent className="flex-1">
        <p className="text-sm">{description}</p>
      </CardContent>
      
      <CardFooter className="flex justify-between pt-2 border-t">
        <div className="flex space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full ${i < relevance / 2 ? 'bg-primary' : 'bg-muted'}`}
            />
          ))}
        </div>
        
        {url && (
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center text-xs text-primary hover:underline"
          >
            Read more
            <ExternalLink className="h-3 w-3 ml-1" />
          </a>
        )}
      </CardFooter>
    </Card>
  );
};

export default InsightCard;
