
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AdCardProps {
    title: string;
    description: string;
    ctaText: string;
    imageSrc?: string;
    brandName?: string;
    onAction?: () => void;
}

const AdCard: React.FC<AdCardProps> = ({
    title,
    description,
    ctaText,
    imageSrc,
    brandName = "Sponsor",
    onAction
}) => {
    return (
        <Card className="my-8 overflow-hidden border-none bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 shadow-sm relative group">
            <div className="absolute top-0 right-0 p-2 opacity-50">
                <Badge variant="outline" className="text-[10px] h-4 px-1 rounded-sm border-indigo-200 text-indigo-400">
                    Sponsored
                </Badge>
            </div>

            <CardContent className="p-0 flex flex-col md:flex-row items-stretch">
                {imageSrc && (
                    <div className="w-full md:w-1/3 bg-gray-200 min-h-[200px] md:min-h-0 relative overflow-hidden">
                        <img
                            src={imageSrc}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r" />
                        <div className="absolute bottom-3 left-3 text-white text-xs font-bold flex items-center gap-1 md:hidden">
                            <Sparkles className="w-3 h-3 text-yellow-300" />
                            {brandName}
                        </div>
                    </div>
                )}

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                    <div className="mb-4">
                        <div className="hidden md:flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">
                            <Sparkles className="w-3 h-3" />
                            {brandName}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 leading-tight">
                            {title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <div>
                        <Button
                            onClick={onAction}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all"
                        >
                            {ctaText} <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default AdCard;
