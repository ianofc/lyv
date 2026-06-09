import React from 'react';
import { motion } from 'framer-motion';
import { LyvLayout } from "@/components/lyv/LyvLayout";
import { 
  BarChart3, Trophy, Brain, Flame, Award, Zap, 
  MessageSquare, Sparkles, Star, Users, CheckCircle2 
} from 'lucide-react';
import { useLyv } from "@/contexts/LyvContext";

export default function Statistics() {
  const { currentUser } = useLyv();

  // Dados fictícios baseados no perfil do usuário conectado
  const stats = {
    level: 4,
    currentXp: 850,
    nextLevelXp: 1200,
    streak: 7,
    cognitiveScore: 88,
    activeDays: 14,
    interactions: {
      posts: 28,
      messages: 156,
      aiPrompts: 42,
      followers: 12,
    },
    cognitiveMetrics: [
      { name: "Agilidade Mental", score: 85, color: "bg-cyan-500" },
      { name: "Foco & Atenção", score: 92, color: "bg-purple-500" },
      { name: "Interação Social", score: 78, color: "bg-rose-500" },
      { name: "Criatividade", score: 89, color: "bg-amber-500" },
      { name: "Sintonia Pessoal", score: 96, color: "bg-emerald-500" },
    ],
    badges: [
      { id: 1, name: "Primeiro Momento", desc: "Criou sua primeira publicação no Lyvifi.", unlocked: true, icon: Star, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
      { id: 2, name: "Conexão Estabelecida", desc: "Criou um chat seguro no mensageiro Thoth.", unlocked: true, icon: MessageSquare, color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20" },
      { id: 3, name: "Sintonia Máxima", desc: "Conseguiu seu primeiro Match no Ressonância.", unlocked: true, icon: HeartIcon, color: "text-rose-500 bg-rose-500/10 border-rose-500/20" },
      { id: 4, name: "Mestre da Mente", desc: "Atingiu pontuação cognitiva acima de 80 pontos.", unlocked: true, icon: Brain, color: "text-purple-500 bg-purple-500/10 border-purple-500/20" },
      { id: 5, name: "Frequência Contínua", desc: "Mantenha uma ofensiva de 7 dias ativos na rede.", unlocked: true, icon: Flame, color: "text-orange-500 bg-orange-500/10 border-orange-500/20" },
      { id: 6, name: "Pioneiro da PentaIA", desc: "Fez 30+ perguntas inteligentes ao ecossistema ZIOS.", unlocked: false, icon: Sparkles, color: "text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200/50 dark:border-white/5 opacity-55" },
    ]
  };

  const xpPercentage = Math.round((stats.currentXp / stats.nextLevelXp) * 100);

  return (
    <LyvLayout>
      <div className="w-full max-w-full mx-auto min-h-screen pt-4 md:pt-8 pb-24 px-4 md:px-8 bg-transparent">
        
        {/* Cabeçalho */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-500">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-600 pb-1 drop-shadow-sm">
              Estatísticas & Gamefication
            </h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">Seu progresso de expansão e desempenho cognitivo.</p>
          </div>
        </div>

        {/* Grade Principal */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          
          {/* Coluna 1 & 2: Level, Métricas Cognitivas e Stats */}
          <div className="xl:col-span-2 space-y-6">
            
            {/* Card de Nível & XP */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-white/70 dark:bg-[#1E293B]/60 border border-white/60 dark:border-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-sm flex flex-col md:flex-row items-center gap-6"
            >
              <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 rounded-full border border-teal-500/30">
                <Award className="w-12 h-12 text-teal-500 animate-pulse" />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-teal-500 text-white font-black text-sm flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {stats.level}
                </div>
              </div>

              <div className="flex-1 w-full text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                  <h2 className="text-xl font-black text-slate-800 dark:text-white">Explorador Cognitivo</h2>
                  <span className="bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-black uppercase px-2 py-0.5 rounded-md border border-teal-500/15">Ativo</span>
                </div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-4">Nível {stats.level} • {stats.currentXp} / {stats.nextLevelXp} XP</p>
                
                {/* Barra de Progresso XP */}
                <div className="w-full h-3.5 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden border border-slate-200/50 dark:border-white/5 p-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
                    style={{ width: `${xpPercentage}%` }}
                  >
                    <span className="text-[8px] font-black text-white">{xpPercentage}%</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Métricas Cognitivas */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-white/70 dark:bg-[#1E293B]/60 border border-white/60 dark:border-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-sm"
            >
              <h2 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2 mb-6">
                <Brain className="w-5 h-5 text-purple-500" /> Desempenho Cognitivo Geral
              </h2>
              
              <div className="space-y-4">
                {stats.cognitiveMetrics.map((metric) => (
                  <div key={metric.name} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{metric.name}</span>
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">{metric.score}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden p-0.5">
                      <div 
                        className={`h-full ${metric.color} rounded-full`}
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Grade de Estatísticas Numéricas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Ofensiva (Streak)", val: `${stats.streak} dias`, icon: Flame, color: "text-orange-500" },
                { label: "Momentos Criados", val: stats.interactions.posts, icon: Star, color: "text-amber-500" },
                { label: "Mensagens Thoth", val: stats.interactions.messages, icon: MessageSquare, color: "text-cyan-500" },
                { label: "Consultas Zios", val: stats.interactions.aiPrompts, icon: Sparkles, color: "text-purple-500" },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + idx * 0.05 }}
                  className="p-4 bg-white/70 dark:bg-[#1E293B]/60 border border-white/60 dark:border-white/5 backdrop-blur-xl rounded-3xl shadow-sm text-center flex flex-col items-center justify-center"
                >
                  <item.icon className={`w-6 h-6 mb-2 ${item.color}`} />
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{item.label}</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white mt-1">{item.val}</span>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Coluna 3: Conquistas (Badges) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-white/70 dark:bg-[#1E293B]/60 border border-white/60 dark:border-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-sm flex flex-col min-h-[500px]"
          >
            <h2 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2 mb-6">
              <Trophy className="w-5 h-5 text-amber-500" /> Medalhas & Conquistas
            </h2>

            <div className="space-y-4 overflow-y-auto flex-1 pr-1 scrollbar-hide">
              {stats.badges.map((badge) => (
                <div 
                  key={badge.id}
                  className={`p-3.5 rounded-2xl flex items-center gap-3.5 border transition-all ${
                    badge.unlocked 
                      ? "bg-white/80 dark:bg-[#1F2029]/80 border-slate-100 dark:border-white/5 shadow-sm" 
                      : "bg-slate-50/50 dark:bg-slate-900/30 border-dashed border-slate-200 dark:border-slate-800/80"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border shrink-0 ${badge.color}`}>
                    <badge.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className={`font-bold text-sm leading-none ${badge.unlocked ? "text-slate-900 dark:text-white" : "text-slate-400 dark:text-slate-500"}`}>{badge.name}</h4>
                      {badge.unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 fill-teal-500/10 shrink-0" />}
                    </div>
                    <p className={`text-[11px] mt-1 font-medium ${badge.unlocked ? "text-slate-500 dark:text-slate-400" : "text-slate-400/80 dark:text-slate-600"}`}>{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </LyvLayout>
  );
}

// Icone Heart auxiliar
function HeartIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
