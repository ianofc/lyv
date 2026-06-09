import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LyvLayout } from "@/components/lyv/LyvLayout";
import { PostCard } from "@/components/lyv/PostCard";
import { api } from "@/services/api";
import { Bookmark, Loader2, Inbox } from 'lucide-react';
import { toast } from "sonner";

export default function Saved() {
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSavedPosts = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/saved-posts/');
      setPosts(response.data);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao buscar seus itens salvos.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedPosts();
  }, []);

  return (
    <LyvLayout>
      <div className="w-full max-w-full mx-auto min-h-screen pt-4 md:pt-8 pb-24 px-4 md:px-8 bg-transparent">
        
        {/* Cabeçalho */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500">
            <Bookmark className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 pb-1 drop-shadow-sm">
              Itens Salvos
            </h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">Sua biblioteca particular de momentos importantes.</p>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="max-w-[700px] mx-auto w-full">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 space-y-4"
              >
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                <p className="text-sm font-semibold text-slate-500 animate-pulse">Carregando itens salvos...</p>
              </motion.div>
            ) : posts.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center bg-white/50 dark:bg-[#1E293B]/40 border border-slate-200/50 dark:border-white/5 backdrop-blur-md rounded-[2rem] p-8 shadow-sm"
              >
                <Inbox className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Nenhum item salvo ainda.</h2>
                <p className="text-slate-500 max-w-sm mt-2 font-medium">
                  Clique no ícone de marcador nos posts para guardá-los e lê-los mais tarde.
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="posts"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="space-y-6"
              >
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </LyvLayout>
  );
}
