import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const ArticleDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get article data from location state or use default if accessed directly
  const article = location.state?.article || {
    title: 'Article Not Found',
    excerpt: 'The requested article could not be found. Please return to the knowledge hub.',
    author: 'System',
    readTime: '2 min read',
    publishDate: new Date().toISOString().split('T')[0],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop',
  };

  // Use the description from the article data or fallback to excerpt
  const articleContent = article.description || article.excerpt;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <Button 
          variant="outline" 
          className="mb-6"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Articles
        </Button>
        
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
          {article.title}
        </h1>
        
        <div className="flex items-center text-muted-foreground text-sm mb-8">
          <span>By {article.author}</span>
          <span className="mx-2">•</span>
          <span>{article.readTime}</span>
          <span className="mx-2">•</span>
          <span>{new Date(article.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        
        <div className="relative w-full h-64 md:h-96 mb-8 rounded-lg overflow-hidden">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="prose max-w-none">
          <ul className="list-disc pl-6 space-y-2 text-foreground/90">
            {articleContent.split('. ').map((sentence, index) => (
              <li key={index} className="text-lg leading-relaxed">
                {sentence.trim()}
                {!sentence.endsWith('.') && !sentence.endsWith('!') && !sentence.endsWith('?') && '.'}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
