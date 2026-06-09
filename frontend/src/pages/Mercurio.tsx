import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { LyvLayout } from "@/components/lyv/LyvLayout";
import { useLyv } from "@/contexts/LyvContext";
import { 
  Newspaper, TrendingUp, Sparkles, Globe, ChevronRight, 
  Loader2, Clock, MessageSquare, Play, Video, Settings2 
} from 'lucide-react';
import { mercurioService, NewsItem, LiveConfig } from '@/services/mercurio';
import { tasService } from '@/services/api';
import { toast } from 'sonner';

export default function Mercurio() {
  const { currentUser } = useLyv();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Últimas');
  const [news, setNews] = useState<NewsItem[]>([]);
  const [trends, setTrends] = useState<any[]>([]);
  const [liveConfig, setLiveConfig] = useState<LiveConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['Últimas', 'Tecnologia', 'Economia', 'Mundo', 'Inovação', 'Ao Vivo'];

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Busca as tendências em alta (TAS)
        const trendsData = await tasService.getTrending();
        setTrends(trendsData.slice(0, 5));

        if (activeCategory === 'Ao Vivo') {
          // Busca configurações da live se estiver na aba ao vivo
          const config = await mercurioService.getLiveConfig();
          setLiveConfig(config);
        } else {
          // Busca as notícias reais do banco do Django
          const newsData = await mercurioService.getNews(activeCategory.toLowerCase());
          setNews(newsData);
        }
      } catch (error) {
        toast.error("Ocorreu um problema ao sincronizar os dados do Mercúrio.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [activeCategory]);

  const timeAgo = (dateString: string) => {
    try {
      const diffMs = Math.abs(new Date().getTime() - new Date(dateString).getTime());
      const hours = diffMs / 3600000;
      if (hours < 1) return 'Agora mesmo';
      if (hours < 24) return `Há ${Math.floor(hours)}h`;
      return `Há ${Math.floor(hours / 24)}d`;
    } catch (e) {
      return 'Recentemente';
    }
  };

  return (
    <LyvLayout>
      <div className="w-full max-w-full mx-auto min-h-screen pt-4 md:pt-8 pb-24 px-4 md:px-6 bg-transparent">
        
        {/* HEADER MERCÚRIO */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 flex items-center gap-3 drop-shadow-sm">
                <Newspaper className="w-10 h-10 text-amber-500" /> Mercúrio
              </h1>
              {currentUser?.is_staff && (
                <Link 
                  to="/mercurio/admin"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/10 dark:bg-white/10 hover:bg-slate-900/20 dark:hover:bg-white/20 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl transition-all border border-slate-200/50 dark:border-white/5 shadow-sm"
                >
                  <Settings2 className="w-3.5 h-3.5" /> Admin Portal
                </Link>
              )}
            </div>
            <p className="text-slate-600 dark:text-slate-400 mt-2 font-medium flex items-center gap-2">
              Curadoria global em tempo real do LYV <span className="text-slate-300 dark:text-slate-700">|</span> <Sparkles className="w-4 h-4 text-purple-500" /> <span className="font-bold text-purple-600 dark:text-purple-400">Íris AI</span>
            </p>
          </div>
          
          <div className="flex bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl rounded-2xl p-1.5 shadow-sm border border-slate-200/50 dark:border-white/10 w-full md:w-auto overflow-x-auto scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat 
                  ? 'bg-amber-500 text-white shadow-md' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                {cat === 'Ao Vivo' ? (
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    Ao Vivo
                  </span>
                ) : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
          
          {/* COLUNA PRINCIPAL: CONTEÚDO */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loading" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }} 
                  className="flex flex-col items-center justify-center py-32"
                >
                  <div className="relative">
                    <Globe className="w-12 h-12 text-amber-500 animate-pulse" />
                    <Sparkles className="w-5 h-5 text-purple-500 absolute -top-1 -right-1 animate-spin" />
                  </div>
                  <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium">Íris está mapeando o ecossistema...</p>
                </motion.div>
              ) : activeCategory === 'Ao Vivo' ? (
                <motion.div 
                  key="live" 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0 }} 
                  className="space-y-6"
                >
                  {liveConfig && liveConfig.is_active ? (
                    <div className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl p-4 md:p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Video className="w-6 h-6 text-red-500 animate-pulse" />
                        <div>
                          <h2 className="text-xl font-black text-slate-900 dark:text-white leading-none">Transmissão em Tempo Real</h2>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Atualização live de dados e áudio</p>
                        </div>
                      </div>

                      {/* Split Layout: Player de Vídeo e Chat */}
                      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        <div className="xl:col-span-2 aspect-video w-full rounded-2xl overflow-hidden border border-slate-200/60 dark:border-white/5 shadow-md bg-black">
                          <iframe 
                            width="100%" 
                            height="100%" 
                            src={liveConfig.video_url} 
                            title="LYV Ao Vivo" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                          />
                        </div>
                        <div className="h-[350px] xl:h-auto min-h-[350px] rounded-2xl overflow-hidden border border-slate-200/60 dark:border-white/5 shadow-md bg-white dark:bg-[#0F172A]/80">
                          {liveConfig.chat_url ? (
                            <iframe 
                              width="100%" 
                              height="100%" 
                              src={liveConfig.chat_url} 
                              title="LYV Live Chat" 
                              frameBorder="0"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-400 dark:text-slate-500">
                              <MessageSquare className="w-8 h-8 mb-2 opacity-50" />
                              <p className="text-sm font-semibold">Chat de transmissão fechado ou integrado</p>
                              <p className="text-xs opacity-75 mt-1">Interaja diretamente pela live do YouTube</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white/40 dark:bg-[#1E293B]/20 backdrop-blur-xl border border-dashed border-slate-300 dark:border-slate-800 rounded-[2.5rem] p-12 text-center flex flex-col items-center justify-center">
                      <Play className="w-12 h-12 text-slate-400 dark:text-slate-600 mb-3 opacity-65" />
                      <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">Nenhuma transmissão ao vivo cadastrada</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">No momento os canais estão offline. Peça para um administrador iniciar uma transmissão no painel.</p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="articles" 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="space-y-6"
                >
                  {news.length === 0 ? (
                    <div className="bg-white/40 dark:bg-[#1E293B]/20 backdrop-blur-xl border border-dashed border-slate-300 dark:border-slate-800 rounded-[2.5rem] p-16 text-center">
                      <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">Nenhuma notícia encontrada nesta categoria</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">As notícias publicadas aparecerão aqui.</p>
                    </div>
                  ) : (
                    <>
                      {/* Destaque Principal (Bento Grid Header) */}
                      <Link 
                        to={`/mercurio/news/${news[0].id}`}
                        className="block group relative rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-200/50 dark:border-white/10 bg-white/60 dark:bg-[#0F172A]/40 backdrop-blur-xl cursor-pointer hover:border-amber-500/30 transition-all duration-300"
                      >
                        <div className="h-[300px] md:h-[400px] w-full overflow-hidden relative">
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
                          <img 
                            src={news[0].image || news[0].image_url || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&fit=crop"} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" 
                            alt="Destaque" 
                          />
                          <div className="absolute top-6 left-6 z-20 bg-amber-500 text-white text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider shadow-md">
                            Destaque
                          </div>
                        </div>
                        <div className="p-6 md:p-10 relative z-20 -mt-16 md:-mt-24">
                          <div className="flex items-center gap-3 mb-3 text-white/80 text-xs font-semibold">
                            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> {news[0].source}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {timeAgo(news[0].published_at)}</span>
                            {news[0].comments_count > 0 && (
                              <>
                                <span>•</span>
                                <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> {news[0].comments_count}</span>
                              </>
                            )}
                          </div>
                          <h2 className="text-2xl md:text-3.5xl font-black text-white leading-tight mb-3 drop-shadow-md group-hover:text-amber-400 transition-colors">
                            {news[0].title}
                          </h2>
                          <p className="text-slate-200 text-sm md:text-base line-clamp-2 mb-4 max-w-3xl font-medium">
                            {news[0].summary}
                          </p>
                          
                          {/* INSIGHT DA ÍRIS */}
                          {news[0].ai_insight && (
                            <div className="bg-purple-950/40 backdrop-blur-md border border-purple-500/30 rounded-2xl p-4 flex items-start gap-3 w-fit max-w-full">
                              <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                              <p className="text-sm text-purple-100 font-medium">{news[0].ai_insight}</p>
                            </div>
                          )}
                        </div>
                      </Link>

                      {/* Grid Secundário (Bento Cards) */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {news.slice(1).map((item) => (
                          <Link 
                            key={item.id}
                            to={`/mercurio/news/${item.id}`}
                            className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-sm border border-slate-200/50 dark:border-white/10 hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 group flex flex-col cursor-pointer"
                          >
                            <div className="h-48 overflow-hidden relative border-b border-slate-200/50 dark:border-white/5">
                               <img 
                                 src={item.image || item.image_url || "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&fit=crop"} 
                                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                                 alt="News" 
                               />
                               <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider border border-slate-200/50 dark:border-white/5 shadow-sm">
                                 {item.category}
                               </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-bold mb-3">
                                   <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {item.source}</span>
                                   <span>{timeAgo(item.published_at)}</span>
                                </div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-amber-500 transition-colors line-clamp-3">
                                  {item.title}
                                </h3>
                              </div>
                              <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200/40 dark:border-white/5">
                                {item.ai_insight ? (
                                   <div className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400 text-xs font-bold">
                                     <Sparkles className="w-4 h-4" /> Insight Íris
                                   </div>
                                ) : (
                                   <div />
                                )}
                                <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                                  <MessageSquare className="w-3.5 h-3.5" /> {item.comments_count}
                                </div>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* COLUNA DIREITA: RADAR TAS E CLIMA */}
          <div className="space-y-6">
            
            {/* RADAR TAS */}
            <div className="bg-white/60 dark:bg-[#1E293B]/40 backdrop-blur-xl rounded-[2.2rem] shadow-sm border border-slate-200/50 dark:border-white/10 p-6 sticky top-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-cyan-500" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 dark:text-white leading-none">Radar TAS</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Assuntos mais quentes do LYV</p>
                </div>
              </div>

              <div className="space-y-4">
                {trends.length === 0 && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">O radar está silencioso hoje.</p>
                )}
                {trends.map((trend, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between group cursor-pointer p-2 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 rounded-xl transition-colors -mx-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-slate-300 dark:text-slate-700 font-black text-lg w-4">{index + 1}</span>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-cyan-500 transition-colors text-sm">
                          {trend.tag || trend.hashtag || trend.topic}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{trend.posts || trend.volume || 'N/A posts'}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
            
            {/* CARD CLIMA / SEU MUNDO */}
            <div className="bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-500 rounded-[2.2rem] shadow-lg p-6 text-white overflow-hidden relative border border-white/10">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
               <h3 className="font-black text-lg opacity-90 mb-1">Seu Mundo</h3>
               <p className="text-3xl font-black mb-4">24°C <span className="text-base opacity-80 font-semibold">Bahia, BR</span></p>
               <p className="text-sm opacity-80 leading-relaxed font-medium">Céu limpo. Um ótimo dia para interagir no ecossistema LYV.</p>
            </div>

          </div>

        </div>
      </div>
    </LyvLayout>
  );
}