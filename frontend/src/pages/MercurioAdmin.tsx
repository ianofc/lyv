import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { LyvLayout } from "@/components/lyv/LyvLayout";
import { useLyv } from "@/contexts/LyvContext";
import { 
  ArrowLeft, FileText, Video, Save, Loader2, Sparkles, 
  Tag, Link2, Upload, AlertCircle 
} from 'lucide-react';
import { mercurioService } from '@/services/mercurio';
import { toast } from 'sonner';

export default function MercurioAdmin() {
  const { currentUser } = useLyv();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  const [isLoading, setIsLoading] = useState(false);
  const [isSavingArticle, setIsSavingArticle] = useState(false);
  const [isSavingLive, setIsSavingLive] = useState(false);

  // Estados do Formulário de Notícia
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tecnologia');
  const [source, setSource] = useState('Íris AI');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [aiInsight, setAiInsight] = useState('');

  // Estados do Formulário da Live
  const [liveVideoUrl, setLiveVideoUrl] = useState('');
  const [liveChatUrl, setLiveChatUrl] = useState('');

  const categories = ['Tecnologia', 'Economia', 'Mundo', 'Inovação', 'Geral'];

  useEffect(() => {
    // Segurança básica no frontend (Bloqueia quem não for admin)
    if (currentUser && !currentUser.is_staff) {
      toast.error("Você não possui privilégios de administrador.");
      navigate('/mercurio');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      try {
        // Carrega configurações da live
        const live = await mercurioService.getLiveConfig();
        setLiveVideoUrl(live.video_url || '');
        setLiveChatUrl(live.chat_url || '');

        // Se estiver editando, carrega os dados da notícia
        if (editId) {
          const article = await mercurioService.getNewsDetail(editId);
          setTitle(article.title || '');
          setSummary(article.summary || '');
          setContent(article.content || '');
          setCategory(article.category || 'Tecnologia');
          setSource(article.source || 'Íris AI');
          setImageUrl(article.image_url || '');
          setAiInsight(article.ai_insight || '');
        }
      } catch (error) {
        console.error("Erro ao carregar dados administrativos:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, [editId]);

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      toast.error("Título e Conteúdo são obrigatórios.");
      return;
    }

    setIsSavingArticle(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('summary', summary);
      formData.append('content', content);
      formData.append('category', category);
      formData.append('source', source);
      formData.append('image_url', imageUrl);
      formData.append('ai_insight', aiInsight);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      if (editId) {
        await mercurioService.updateNews(editId, formData);
        toast.success("Notícia atualizada com sucesso!");
      } else {
        await mercurioService.createNews(formData);
        toast.success("Notícia publicada no Mercúrio!");
      }
      
      navigate('/mercurio');
    } catch (error) {
      toast.error("Erro ao salvar a notícia.");
    } finally {
      setIsSavingArticle(false);
    }
  };

  const handleSaveLive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveVideoUrl) {
      toast.error("A URL de vídeo da live é obrigatória.");
      return;
    }

    setIsSavingLive(true);
    try {
      await mercurioService.updateLiveConfig(liveVideoUrl, liveChatUrl);
      toast.success("Transmissão ao vivo atualizada!");
    } catch (error) {
      toast.error("Erro ao atualizar links da live.");
    } finally {
      setIsSavingLive(false);
    }
  };

  if (isLoading) {
    return (
      <LyvLayout>
        <div className="w-full h-screen flex flex-col items-center justify-center">
          <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium">Carregando painel de controle...</p>
        </div>
      </LyvLayout>
    );
  }

  return (
    <LyvLayout>
      <div className="w-full max-w-[950px] mx-auto pt-4 md:pt-8 pb-24 px-4 md:px-6 bg-transparent">
        
        {/* BOTÃO VOLTAR */}
        <Link 
          to="/mercurio" 
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao Mercúrio
        </Link>

        <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-600 mb-8 drop-shadow-sm">
          Administração do Mercúrio
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
          
          {/* COLUNA PRINCIPAL: FORMULÁRIO DE NOTÍCIAS */}
          <section className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200/50 dark:border-white/5">
              <FileText className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {editId ? 'Editar Notícia' : 'Publicar Nova Notícia'}
              </h2>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-5">
              {/* Título */}
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">Título da Notícia</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Escreva um título chamativo..."
                  className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-bold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Subtítulo / Resumo */}
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">Resumo ou Linha de Apoio</label>
                <textarea 
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Um breve resumo para a listagem ou cabeçalho..."
                  rows={2}
                  className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-semibold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              {/* Grid: Categoria e Fonte */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Categoria</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-black/20 text-slate-800 dark:text-white text-sm font-bold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat} className="bg-white dark:bg-[#1E293B] text-slate-950 dark:text-white">{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">Fonte da Notícia</label>
                  <input 
                    type="text" 
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    placeholder="Ex: Íris AI, G1, TechTudo..."
                    className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-bold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Imagem Capa (Escolha: Upload ou URL) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider flex items-center gap-1"><Link2 className="w-3.5 h-3.5" /> URL da Imagem</label>
                  <input 
                    type="text" 
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://exemplo.com/foto.jpg"
                    className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-bold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider flex items-center gap-1"><Upload className="w-3.5 h-3.5" /> Enviar Arquivo</label>
                  <div className="relative w-full h-[52px] bg-slate-900/5 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center px-4 overflow-hidden">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-bold truncate">
                      {imageFile ? imageFile.name : 'Selecionar arquivo...'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Conteúdo Principal */}
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">Conteúdo da Matéria</label>
                <textarea 
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Escreva todo o corpo da notícia aqui..."
                  rows={10}
                  className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-semibold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-amber-500 resize-y"
                />
              </div>

              {/* Análise da Íris AI */}
              <div className="space-y-1.5 p-4 bg-purple-950/15 border border-purple-500/20 rounded-2xl">
                <label className="text-xs font-black uppercase text-purple-600 dark:text-purple-400 tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Curadoria / Insight Íris AI
                </label>
                <textarea 
                  value={aiInsight}
                  onChange={(e) => setAiInsight(e.target.value)}
                  placeholder="Comentário ou avaliação analítica da Íris sobre esta matéria..."
                  rows={2}
                  className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-purple-500/50 dark:placeholder-purple-400/35 text-sm font-semibold rounded-2xl p-4 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-purple-500 resize-none mt-2"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSavingArticle}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-500 text-white font-black rounded-2xl shadow-md shadow-amber-500/10 transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-sm uppercase tracking-wider"
              >
                {isSavingArticle ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {editId ? 'Atualizar Notícia' : 'Publicar Notícia'}
              </button>
            </form>
          </section>

          {/* COLUNA DIREITA: AJUSTAR LIVE */}
          <aside className="space-y-6">
            
            <div className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.2rem] p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200/50 dark:border-white/5">
                <Video className="w-5 h-5 text-red-500" />
                <h3 className="font-black text-slate-900 dark:text-white text-base">Transmissão Ao Vivo</h3>
              </div>
              
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-[11px] text-red-700 dark:text-red-400 font-bold leading-relaxed">
                  Use links embed do YouTube (ex: https://www.youtube.com/embed/LIVE_ID)
                </p>
              </div>

              <form onSubmit={handleSaveLive} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">URL do Vídeo Embed</label>
                  <input 
                    type="text" 
                    value={liveVideoUrl}
                    onChange={(e) => setLiveVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/embed/..."
                    className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-500 text-xs font-bold rounded-xl p-3 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-red-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">URL do Chat Embed (Opcional)</label>
                  <input 
                    type="text" 
                    value={liveChatUrl}
                    onChange={(e) => setLiveChatUrl(e.target.value)}
                    placeholder="https://www.youtube.com/live_chat?..."
                    className="w-full bg-slate-900/5 dark:bg-black/20 text-slate-900 dark:text-white placeholder-slate-500 text-xs font-bold rounded-xl p-3 border border-slate-200 dark:border-white/10 focus:outline-none focus:border-red-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSavingLive}
                  className="w-full py-3 bg-red-500 hover:bg-red-600 disabled:bg-slate-500 text-white font-black rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 text-xs uppercase tracking-wider"
                >
                  {isSavingLive ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  Atualizar Live
                </button>
              </form>
            </div>

          </aside>

        </div>
      </div>
    </LyvLayout>
  );
}
