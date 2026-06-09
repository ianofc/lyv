import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LyvLayout } from "@/components/lyv/LyvLayout";
import { Heart, X, RotateCcw, MessageCircle, Sparkles, AlertCircle, Check } from 'lucide-react';
import { api } from "@/services/api";
import { useLyv } from "@/contexts/LyvContext";
import { toast } from "sonner";

interface Profile {
  id: number;
  name: string;
  age: number;
  username: string;
  bio: string;
  avatar: string;
  interests: string[];
  role: string;
}

const MOCK_PROFILES: Profile[] = [
  {
    id: 101,
    name: "Clara Mota",
    age: 24,
    username: "claramota",
    bio: "Desenvolvedora Frontend. Apaixonada por CSS clean, café especial e noites jogando indie games. Vamos programar um match?",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop",
    interests: ["React", "UI/UX", "Café", "Lo-Fi"],
    role: "Front-end Dev"
  },
  {
    id: 102,
    name: "Gabriel Ramos",
    age: 27,
    username: "gabriel_design",
    bio: "Product Designer. Acredito que menos é mais. Gosto de fotografia urbana, exposições de arte e paletas de cores HSL harmoniosas.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop",
    interests: ["Design System", "Figma", "Fotografia", "Vinho"],
    role: "UX Designer"
  },
  {
    id: 103,
    name: "Renata Abreu",
    age: 25,
    username: "renata_abreu",
    bio: "Cientista de Dados. Analiso dados de dia e leio ficção científica à noite. Já fiz as contas e a probabilidade de darmos certo é de 99.8%.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&auto=format&fit=crop",
    interests: ["Data Science", "AI/ML", "Livros", "Sci-Fi"],
    role: "Data Scientist"
  },
  {
    id: 104,
    name: "André Cruz",
    age: 29,
    username: "andrecruz",
    bio: "Full Stack Engineer. TypeScript, Python e Docker. Gosto de correr no parque nos fins de semana e explorar novos restaurantes locais.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop",
    interests: ["Fullstack", "NodeJS", "Corrida", "Gastronomia"],
    role: "Software Engineer"
  },
  {
    id: 105,
    name: "Juliana Viegas",
    age: 23,
    username: "ju_viegas",
    bio: "Mobile Developer (iOS/Swift). Colecionadora de discos de vinil, entusiasta de trilhas e viciada em açaí. Manda um alô!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop",
    interests: ["Swift", "Mobile", "Trilhas", "Música"],
    role: "Mobile Dev"
  }
];

export default function Resonance() {
  const { currentUser } = useLyv();
  const navigate = useNavigate();
  
  const [profiles, setProfiles] = useState<Profile[]>(MOCK_PROFILES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<Profile[]>([]);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<Profile | null>(null);
  const [isStartingDm, setIsStartingDm] = useState(false);

  // Carregar matches do localStorage
  useEffect(() => {
    const savedMatches = localStorage.getItem('@lyv:resonance_matches');
    if (savedMatches) {
      setMatches(JSON.parse(savedMatches));
    }
  }, []);

  // Controlar gestos de arrasto do Framer Motion
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0.5, 1, 1, 1, 0.5]);

  const activeProfile = profiles[currentIndex];

  const handleSwipe = (direction: 'left' | 'right') => {
    if (!activeProfile) return;

    if (direction === 'right') {
      // 40% de chance de match simulado para dinamismo
      const isMatch = Math.random() < 0.40;
      if (isMatch) {
        // Evita matches duplicados
        if (!matches.some(m => m.id === activeProfile.id)) {
          const updatedMatches = [...matches, activeProfile];
          setMatches(updatedMatches);
          localStorage.setItem('@lyv:resonance_matches', JSON.stringify(updatedMatches));
        }
        setMatchedProfile(activeProfile);
        setShowMatchModal(true);
      } else {
        toast.info(`Você curtiu ${activeProfile.name}!`);
      }
    }

    setCurrentIndex(prev => prev + 1);
    x.set(0); // Reseta a posição do card
  };

  const handleReset = () => {
    setCurrentIndex(0);
    toast.success("Lista de perfis reiniciada!");
  };

  const handleStartChat = async (profile: Profile) => {
    setIsStartingDm(true);
    try {
      // Inicia DM real no Thoth/Django
      const response = await api.post('/chat/start-dm/', { username: profile.username });
      const roomId = response.data.room_id;
      
      // Fecha modal se estiver aberto e redireciona
      setShowMatchModal(false);
      navigate(`/messages?room_id=${roomId}`);
      toast.success(`Conexão segura com ${profile.name} aberta no Thoth!`);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao iniciar chat com este perfil.");
    } finally {
      setIsStartingDm(false);
    }
  };

  return (
    <LyvLayout>
      <div className="w-full max-w-full mx-auto min-h-screen pt-4 md:pt-8 pb-24 px-4 md:px-8 bg-transparent">
        
        {/* Cabeçalho */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-500">
            <Heart className="w-6 h-6 fill-current animate-pulse" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600 pb-1 drop-shadow-sm">
              Ressonância
            </h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">Descubra conexões alinhadas com sua frequência no Multiverso.</p>
          </div>
        </div>

        {/* Layout de duas colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8 items-start">
          
          {/* Coluna 1: Deck de Cartões de Swipe */}
          <div className="flex flex-col items-center justify-center min-h-[500px]">
            <AnimatePresence mode="wait">
              {currentIndex < profiles.length ? (
                <div className="relative w-full max-w-[400px] h-[550px] flex items-center justify-center">
                  
                  {/* Card de Fundo (Próximo Perfil) */}
                  {currentIndex + 1 < profiles.length && (
                    <div className="absolute w-[95%] h-[95%] bg-white dark:bg-[#1F2029] rounded-[2.5rem] border border-slate-200/50 dark:border-white/5 shadow-md scale-95 translate-y-4 opacity-70 overflow-hidden pointer-events-none">
                      <img src={profiles[currentIndex + 1].avatar} alt="" className="w-full h-2/3 object-cover filter blur-[2px]" />
                    </div>
                  )}

                  {/* Card Ativo */}
                  <motion.div
                    key={activeProfile.id}
                    drag="x"
                    dragConstraints={{ left: -1000, right: 1000 }}
                    style={{ x, rotate, opacity }}
                    onDragEnd={(e, info) => {
                      if (info.offset.x > 130) {
                        handleSwipe('right');
                      } else if (info.offset.x < -130) {
                        handleSwipe('left');
                      }
                    }}
                    className="absolute w-full h-full bg-white dark:bg-[#1F2029] rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing flex flex-col z-10 select-none"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ x: x.get() > 0 ? 800 : -800, opacity: 0, transition: { duration: 0.2 } }}
                  >
                    
                    {/* Imagem do Perfil */}
                    <div className="relative w-full h-[65%]">
                      <img 
                        src={activeProfile.avatar} 
                        alt={activeProfile.name} 
                        className="w-full h-full object-cover pointer-events-none"
                      />
                      {/* Degradê na imagem */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                      
                      {/* Nome, Idade e Cargo */}
                      <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                        <div className="flex items-baseline gap-2">
                          <h2 className="text-2xl font-black">{activeProfile.name}</h2>
                          <span className="text-lg font-bold opacity-90">{activeProfile.age}</span>
                        </div>
                        <p className="text-xs font-bold text-rose-400 uppercase tracking-widest mt-1">{activeProfile.role}</p>
                      </div>
                    </div>

                    {/* Informações detalhadas / Bio */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-300 font-medium line-clamp-3">
                        {activeProfile.bio}
                      </p>

                      {/* Interesses */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {activeProfile.interests.map(tag => (
                          <span key={tag} className="text-[10px] font-black text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/15">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Overlay visual de arrasto */}
                    <motion.div 
                      style={{ opacity: useTransform(x, [0, 100], [0, 1]) }}
                      className="absolute inset-0 border-[6px] border-emerald-500 bg-emerald-500/10 pointer-events-none rounded-[2.5rem] flex items-center justify-center"
                    >
                      <span className="text-4xl font-black text-emerald-500 bg-white dark:bg-slate-900 border-4 border-emerald-500 px-6 py-2 rounded-2xl rotate-[-12deg] tracking-wider">MATCH</span>
                    </motion.div>
                    <motion.div 
                      style={{ opacity: useTransform(x, [0, -100], [0, 1]) }}
                      className="absolute inset-0 border-[6px] border-rose-500 bg-rose-500/10 pointer-events-none rounded-[2.5rem] flex items-center justify-center"
                    >
                      <span className="text-4xl font-black text-rose-500 bg-white dark:bg-slate-900 border-4 border-rose-500 px-6 py-2 rounded-2xl rotate-[12deg] tracking-wider">PULAR</span>
                    </motion.div>

                  </motion.div>

                  {/* Ações/Botões Inferiores do Card */}
                  <div className="absolute -bottom-8 flex items-center gap-6 z-20">
                    <button 
                      onClick={() => handleSwipe('left')}
                      className="w-16 h-16 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 text-rose-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                      title="Pular"
                    >
                      <X className="w-8 h-8" />
                    </button>
                    <button 
                      onClick={handleReset}
                      className="w-12 h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 text-amber-500 rounded-full flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all"
                      title="Recomeçar"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleSwipe('right')}
                      className="w-16 h-16 bg-gradient-to-tr from-rose-500 to-pink-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all border-0 shadow-rose-500/20"
                      title="Curtir"
                    >
                      <Heart className="w-8 h-8 fill-current" />
                    </button>
                  </div>

                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full max-w-[400px] bg-white/50 dark:bg-[#1E293B]/40 border border-slate-200/50 dark:border-white/5 backdrop-blur-md rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center shadow-md py-16"
                >
                  <Sparkles className="w-14 h-14 text-indigo-500 mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">Fim da Frequência</h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-xs leading-relaxed font-medium">
                    Você analisou todos os perfis alinhados hoje. Tente reiniciar a lista para dar uma nova olhada!
                  </p>
                  <button 
                    onClick={handleReset}
                    className="mt-6 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl shadow-md hover:scale-105 transition-transform border-0 flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Recomeçar Lista
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Coluna 2: Matches Recentes */}
          <div className="bg-white/50 dark:bg-[#1E293B]/40 border border-slate-200/50 dark:border-white/5 backdrop-blur-md rounded-[2.5rem] p-6 shadow-sm min-h-[500px] flex flex-col">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-indigo-500" /> Matches Recentes
            </h3>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-hide">
              {matches.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20 opacity-50">
                  <Heart className="w-10 h-10 text-slate-300 dark:text-slate-700 mb-2" />
                  <p className="text-xs text-slate-500 font-bold">Nenhum match ainda.</p>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">Swipe para a direita nos perfis para encontrar conexões.</p>
                </div>
              ) : (
                matches.map(profile => (
                  <div 
                    key={profile.id}
                    className="p-3 bg-white/70 dark:bg-[#1F2029]/80 rounded-2xl flex items-center justify-between border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={profile.avatar} 
                        alt={profile.name} 
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-800" 
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight group-hover:text-rose-500 transition-colors">{profile.name}</h4>
                        <p className="text-[11px] text-slate-500 font-medium">@{profile.username}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartChat(profile)}
                      disabled={isStartingDm}
                      className="p-2.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors disabled:opacity-50"
                      title="Enviar Mensagem no Thoth"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* MODAL NEON: IT'S A MATCH! */}
      <AnimatePresence>
        {showMatchModal && matchedProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="w-full max-w-md bg-[#181B23]/95 border-2 border-rose-500/50 rounded-[3rem] p-8 text-center shadow-[0_0_50px_rgba(244,63,94,0.3)] text-white flex flex-col items-center"
            >
              
              <div className="relative mb-6">
                <Sparkles className="w-16 h-16 text-rose-500 fill-rose-500/20 animate-spin-slow" />
                <Heart className="w-8 h-8 text-rose-500 fill-rose-500 absolute inset-0 m-auto animate-pulse" />
              </div>

              <h2 className="text-3xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-500 to-indigo-400 drop-shadow-[0_2px_10px_rgba(244,63,94,0.4)]">
                Ressonância!
              </h2>
              <p className="text-sm font-semibold text-slate-400 mt-2">Você e {matchedProfile.name} estão vibrando na mesma frequência.</p>

              {/* Avatares Lado a Lado */}
              <div className="flex items-center gap-6 my-8 relative">
                <div className="relative">
                  <img 
                    src={currentUser?.avatar || "https://github.com/shadcn.png"} 
                    alt="Você" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl rotate-[-6deg]" 
                  />
                  <span className="absolute bottom-0 right-0 bg-indigo-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">Você</span>
                </div>

                <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center z-10 shadow-lg shrink-0">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </div>

                <div className="relative">
                  <img 
                    src={matchedProfile.avatar} 
                    alt={matchedProfile.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-rose-500 shadow-xl rotate-[6deg]" 
                  />
                  <span className="absolute bottom-0 left-0 bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">Match</span>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="w-full flex flex-col gap-3">
                <button
                  onClick={() => handleStartChat(matchedProfile)}
                  disabled={isStartingDm}
                  className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-extrabold rounded-2xl shadow-lg border-0 hover:scale-102 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <MessageCircle className="w-5 h-5 fill-current" /> Enviar Mensagem no Thoth
                </button>

                <button
                  onClick={() => setShowMatchModal(false)}
                  className="w-full py-3 bg-white/5 hover:bg-white/10 text-slate-300 font-bold rounded-2xl transition-all border border-white/10 hover:text-white"
                >
                  Continuar Navegando
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </LyvLayout>
  );
}
