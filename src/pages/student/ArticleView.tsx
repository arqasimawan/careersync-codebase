
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Share2, Clock, User, Bookmark } from 'lucide-react';
import { mockInsights } from '@/data/insightsData';
import AdCard from '@/components/ads/AdCard';

const ArticleView: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const article = mockInsights.find(insight => insight.id === id);

    if (!article) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center min-h-[50vh]">
                    <h1 className="text-2xl font-bold mb-4">Article not found</h1>
                    <Button onClick={() => navigate('/student/insights')}>Back to Insights</Button>
                </div>
            </DashboardLayout>
        );
    }

    // Split content by ad placeholder
    const contentParts = article.content ? article.content.split('<!-- AD_PLACEHOLDER -->') : [];

    return (
        <DashboardLayout>
            {/* Reading Progress Indicator could go here */}

            <div className="max-w-4xl mx-auto px-4 py-6 md:py-10">
                <Button
                    variant="ghost"
                    className="mb-8 hover:bg-transparent pl-0 hover:text-primary transition-colors text-muted-foreground"
                    onClick={() => navigate('/student/insights')}
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Intelligence
                </Button>

                <article className="prose prose-slate dark:prose-invert lg:prose-lg max-w-none">
                    {/* Header */}
                    <div className="space-y-4 mb-10 not-prose">
                        <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 uppercase tracking-wide">
                            {article.category}
                        </Badge>

                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
                            {article.title}
                        </h1>

                        <p className="text-xl text-muted-foreground border-l-4 border-primary/50 pl-4 italic">
                            {article.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y border-border py-4">
                            <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span className="font-medium">{article.source}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{article.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>5 min read</span>
                            </div>
                            <div className="flex-grow"></div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted"><Share2 className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted"><Bookmark className="w-4 h-4" /></Button>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    {article.imageSrc && (
                        <div className="rounded-2xl overflow-hidden mb-12 shadow-lg aspect-[21/9] not-prose">
                            <img
                                src={article.imageSrc}
                                alt={article.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Dynamic Content */}
                    <div className="text-foreground/90 leading-relaxed font-serif text-lg">
                        {contentParts.map((part, index) => (
                            <React.Fragment key={index}>
                                <div dangerouslySetInnerHTML={{ __html: part }} />

                                {/* Insert Ad between parts, but not after the last one */}
                                {index < contentParts.length - 1 && (
                                    <div className="not-prose my-12">
                                        {index % 2 === 0 ? (
                                            <AdCard
                                                title="Master Cloud Architecture"
                                                description="Get certified on AWS, Azure, and Google Cloud with our comprehensive learning paths. Start your free trial today."
                                                ctaText="Start Learning"
                                                brandName="CloudAcademy"
                                                imageSrc="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2600"
                                            />
                                        ) : (
                                            <AdCard
                                                title="Secure Your Code"
                                                description="Find and fix vulnerabilities in your code before they reach production. The most trusted developer security platform."
                                                ctaText="Scan for Free"
                                                brandName="Snyk"
                                            />
                                        )}
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </article>

                <div className="mt-16 pt-8 border-t border-border text-center">
                    <h3 className="text-2xl font-bold mb-4">Enjoyed this article?</h3>
                    <p className="text-muted-foreground mb-6">Subscribe to our newsletter for weekly insights.</p>
                    <div className="flex justify-center gap-4">
                        <Button variant="outline" onClick={() => navigate('/student/insights')}>Read More Articles</Button>
                        <Button>Subscribe Now</Button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default ArticleView;
