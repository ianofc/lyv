import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LyvLayout } from "@/components/lyv/LyvLayout";
import { useLyv } from "@/contexts/LyvContext";
import { UserAvatar } from "@/components/lyv/UserAvatar";
import { 
  ArrowLeft, Calendar, Globe, Sparkles, Send, 
  Trash2, Edit3, MessageSquare, Loader2 
} from 'lucide-react';
import { mercurioService, NewsItem, NewsComment } from '@/services/mercurio';
import { toast } from 'sonner';

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser } = useLyv();
  const [article, setArticle] = useState<NewsItem | null>(null);
  const [comments, setComments] = useState<NewsComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    const fetchArticleData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const [articleData, commentsData] = await Promise.all([
          mercurioService.getNewsDetail(id),
          mercurioService.getComments(id)
        ]);
        setArticle(articleData);
        setComments(commentsData);
      } catch (error) {
        toast.error("Notícia não encontrada no ecossistema.");
        navigate('/mercurio');
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticleData();
  }, [id, navigate]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newComment.trim() || isSubmittingComment) return;

    setIsSubmittingComment(true);
    try {
      const addedComment = await mercurioService.postComment(id, newComment);
      setComments((prev) => [...prev, addedComment]);
      setNewComment('');
      toast.success("Comentário publicado com sucesso!");
    } catch (error) {
      toast.error("Erro ao publicar comentário.");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteArticle = async () => {
    if (!id) return;
    if (window.confirm("Deseja realmente excluir esta notícia permanentemente?")) {
      try {
        await mercurioService.deleteNews(id);
        toast.success("Notícia removida do Mercúrio!");
        navigate('/mercurio');
      } catch (error) {
        toast.error("Erro ao deletar notícia.");
      }
    }
  };

  const formatFullDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <LyvLayout>
        <div className="w-full h-screen flex flex-col items-center justify-center">
          <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium">Carregando notícia...</p>
        </div>
      </LyvLayout>
    );
  }

  if (!article) return null;

  return (
    <LyvLayout>
      <div className="w-full max-w-[850px] mx-auto pt-4 md:pt-8 pb-24 px-4 md:px-6 bg-transparent">
        
        {/* BOTÃO VOLTAR */}
        <Link 
          to="/mercurio" 
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao Mercúrio
        </Link>

        {/* ARTIGO COMPLETO */}
        <article className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl p-6 md:p-10 mb-8">
          
          {/* AÇÕES DE ADMIN */}
          {currentUser?.is_staff && (
            <div className="flex justify-end gap-2 mb-6">
              <button 
                onClick={() => navigate(`/mercurio/admin?edit=${article.id}`)}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 text-xs font-bold rounded-xl transition-all border border-blue-500/20"
              >
                <Edit3 className="w-3.5 h-3.5" /> Editar
              </button>
              <button 
                onClick={handleDeleteArticle}
                className="flex items-center gap-1.5 px-4 py-2 bg-red-500/10 text-red-600 hover:bg-red-500/20 text-xs font-bold rounded-xl transition-all border border-red-500/20"
              >
                <Trash2 className="w-3.5 h-3.5" /> Excluir
              </button>
            </div>
          )}

          {/* META DADOS */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wider">
            <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 px-3 py-1.5 rounded-full border border-amber-500/25">
              {article.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Globe className="w-4 h-4" /> {article.source}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {formatFullDate(article.published_at)}
            </span>
          </div>

          {/* TÍTULO */}
          <h1 className="text-3xl md:text-4.5xl font-black text-slate-900 dark:text-white leading-tight mb-4">
            {article.title}
          </h1>

          {/* RESUMO / SUBTÍTULO */}
          {article.summary && (
            <p className="text-lg font-semibold text-slate-600 dark:text-slate-300 border-l-4 border-amber-500 pl-4 py-1 mb-8 leading-relaxed">
              {article.summary}
            </p>
          )}

          {/* IMAGEM DE CAPA */}
          {(article.image || article.image_url) && (
            <div className="w-full h-[300px] md:h-[450px] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-md mb-8">
              <img 
                src={article.image || article.image_url} 
                className="w-full h-full object-cover" 
                alt={article.title} 
              />
            </div>
          )}

          {/* CONTEÚDO RICH TEXT */}
          <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 text-base md:text-lg leading-relaxed space-y-6 whitespace-pre-line font-normal">
            {article.content}
          </div>

          {/* INSIGHT DA ÍRIS AI */}
          {article.ai_insight && (
            <div className="mt-10 bg-gradient-to-r from-purple-900/20 to-indigo-900/20 backdrop-blur-xl border border-purple-500/30 rounded-[2rem] p-6 flex flex-col md:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-purple-600 dark:text-purple-400 uppercase tracking-wider">Insight da Íris AI</h4>
                <p className="text-sm text-slate-800 dark:text-slate-200 mt-2 font-semibold leading-relaxed">
                  {article.ai_insight}
                </p>
              </div>
            </div>
          )}
        </article>

        {/* SEÇÃO DE COMENTÁRIOS */}
        <section className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-6 md:p-10 shadow-2xl">
          <div className="flex items-center gap-2 mb-6">
            <MessageSquare className="w-6 h-6 text-amber-500" />
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Comentários ({comments.length})</h3>
          </div>

          {/* LISTA DE COMENTÁRIOS */}
          <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
            {comments.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">Seja o primeiro a expressar sua opinião!</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="flex gap-3 items-start border-b border-slate-200/50 dark:border-white/5 pb-4 last:border-0 last:pb-0">
                  <UserAvatar 
                    user={comment.author_details} 
                    className="w-9 h-9" 
                  />
                  <div className="flex-1 bg-slate-900/5 dark:bg-black/15 rounded-2xl p-4 border border-slate-200/40 dark:border-white/5">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {comment.author_details.first_name || comment.author_details.username}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
                        {new Date(comment.created_at).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 font-medium whitespace-pre-wrap leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* FORMULÁRIO DE COMENTÁRIO */}
          <form onSubmit={handlePostComment} className="flex gap-3 items-start">
            <UserAvatar 
              user={currentUser} 
              className="w-10 h-10" 
            />
            <div className="flex-1 relative">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escreva um comentário sobre esta notícia..."
                rows={2}
                className="w-full bg-slate-900/5 dark:bg-black/25 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 text-sm font-semibold rounded-2xl p-4 pr-12 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 resize-none"
              />
              <button
                type="submit"
                disabled={!newComment.trim() || isSubmittingComment}
                className="absolute right-3 bottom-4 p-2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-400 text-white rounded-xl shadow-md transition-all flex items-center justify-center disabled:opacity-50"
              >
                {isSubmittingComment ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </form>
        </section>

      </div>
    </LyvLayout>
  );
}
