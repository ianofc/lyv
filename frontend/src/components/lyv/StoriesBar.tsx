import { Plus } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useLyv } from "@/contexts/LyvContext";

export function StoriesBar() {
  const { currentUser } = useLyv();

  const stories = [
    { 
      id: 5, 
      user: "Você", 
      avatar: currentUser?.avatar || "https://github.com/shadcn.png", 
      storyImg: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop", 
      isUser: true 
    },
    { 
      id: 1, 
      user: "Juliana", 
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop", 
      storyImg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop" 
    },
    { 
      id: 2, 
      user: "Maicon", 
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop", 
      storyImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&auto=format&fit=crop" 
    },
    { 
      id: 3, 
      user: "André", 
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop", 
      storyImg: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&auto=format&fit=crop" 
    },
    { 
      id: 4, 
      user: "Renata", 
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop", 
      storyImg: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&auto=format&fit=crop" 
    },
  ];

  return (
    <div className="w-full px-1 mb-6">
      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 pl-1">Stories</h4>
      <ScrollArea className="w-full overflow-visible whitespace-nowrap">
        <div className="flex p-1 space-x-4 w-max">
          {stories.map((story) => (
            <div 
              key={story.id} 
              className="relative w-28 h-44 sm:w-32 sm:h-52 rounded-2xl overflow-hidden shadow-md dark:shadow-black/40 border border-white/20 dark:border-white/5 cursor-pointer group flex flex-col justify-between"
            >
              {/* Imagem de Fundo do Story */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={story.storyImg} 
                  alt={story.user} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                {/* Overlay Degradê para Escurecer e dar Contraste */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75 z-10" />
              </div>

              {/* Botão de Add ou Avatar de Usuário */}
              <div className="relative z-20 p-3">
                {story.isUser ? (
                  <div className="w-9 h-9 rounded-full bg-indigo-600 border-2 border-white dark:border-slate-900 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Plus className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                ) : (
                  <img 
                    src={story.avatar} 
                    alt={story.user} 
                    className="w-9 h-9 rounded-full border-2 border-indigo-500 dark:border-indigo-400 shadow-lg object-cover" 
                  />
                )}
              </div>

              {/* Nome do Usuário na Base */}
              <div className="relative z-20 p-3">
                <span className="text-xs font-extrabold text-white tracking-wide drop-shadow-md select-none block truncate">
                  {story.user}
                </span>
              </div>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}