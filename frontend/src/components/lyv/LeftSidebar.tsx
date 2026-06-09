import React, { useState, useEffect } from "react";
import { 
  Home, Compass, MessageCircle, Settings, LogOut, 
  Newspaper, Tv, Clapperboard, Store, Heart, Bookmark, BarChart3, Sun, Moon, Bell 
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLyv } from "@/contexts/LyvContext";
import { useTheme } from "@/contexts/ThemeContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Link } from "react-router-dom";
import { UserAvatar } from "./UserAvatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { heimdallService } from "@/services/api";

export function LeftSidebar({ mobile = false }: { mobile?: boolean }) {
  const { currentUser, logout } = useLyv();
  const { theme, toggleTheme } = useTheme();

  const [unreadCount, setUnreadCount] = useState(0);
  const [recentNotifications, setRecentNotifications] = useState<any[]>([]);

  const fetchNotifs = async () => {
    try {
      const data = await heimdallService.getNotifications();
      const unread = data.filter((n: any) => !n.is_read).length;
      setUnreadCount(unread);
      setRecentNotifications(data.slice(0, 5));
    } catch (err) {
      console.error("Heimdall offline:", err);
    }
  };

  useEffect(() => {
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkAsRead = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await heimdallService.markAsRead();
      setUnreadCount(0);
      setRecentNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const menu = [
    { icon: Home, label: "Início", path: "/" },
    { icon: Clapperboard, label: "Reels", path: "/reels" },
    { icon: Tv, label: "Canais", path: "/canais" },
    { icon: Store, label: "Network", path: "/network" },
    { icon: Newspaper, label: "Mercúrio", path: "/mercurio" },
    { icon: Compass, label: "Explorar", path: "/explore" },
    { icon: MessageCircle, label: "Thoth", path: "/messages" },
    { icon: Heart, label: "Ressonância", path: "/resonance" },
    { icon: Bookmark, label: "Salvos", path: "/saved" },
    { icon: BarChart3, label: "Estatísticas", path: "/statistics" },
    { icon: Settings, label: "Ajustes", path: "/settings" },
  ];

  if (mobile) {
    return (
      <div className="flex items-center justify-between w-full px-2">
         {menu.slice(0, 5).map(i => <NavLink key={i.path} {...i} mobile to={i.path} />)}
      </div>
    );
  }

  return (
    <div className="sticky top-0 z-50 flex items-center h-screen">
        <TooltipProvider delayDuration={100}>
          <div className="bg-white/70 dark:bg-[#1E293B]/60 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-2xl rounded-[50px] py-8 flex flex-col items-center gap-6 w-[72px] max-h-[90vh] transition-all duration-500 ml-auto mr-4">
            
            <Link to="/profile" className="transition-transform hover:scale-105">
                <UserAvatar 
                    user={currentUser} 
                    className="w-12 h-12 shadow-md border-2 border-white dark:border-[#1E293B]" 
                    showBadge={true} 
                    hoverEffect={true}
                />
            </Link>

            <nav className="flex flex-col items-center w-full gap-3 px-2 overflow-y-auto scrollbar-hide">
              {/* Dropdown de Notificações Popover (Heimdall) */}
              <Popover>
                <PopoverTrigger asChild>
                  <button className="relative p-3 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300">
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-[10px] font-black text-white rounded-full flex items-center justify-center shadow-md animate-pulse">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent side="right" align="start" className="w-80 ml-2 rounded-[2rem] p-4 bg-white/95 dark:bg-[#1F2029]/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-2xl z-[100] text-slate-900 dark:text-white">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/50 dark:border-slate-800/50">
                    <h3 className="font-bold text-sm flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                      <Bell size={16} /> Alertas (Heimdall)
                    </h3>
                    {unreadCount > 0 && (
                      <button onClick={handleMarkAsRead} className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                        Limpar todos
                      </button>
                    )}
                  </div>
                  <div className="space-y-2 max-h-[250px] overflow-y-auto scrollbar-hide">
                    {recentNotifications.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">Nenhuma notificação recente.</p>
                    ) : (
                      recentNotifications.map((notif: any) => (
                        <div key={notif.id} className={`p-2.5 rounded-2xl text-xs flex flex-col gap-0.5 border transition-all ${notif.is_read ? 'bg-transparent border-transparent text-slate-600 dark:text-slate-400' : 'bg-indigo-500/5 dark:bg-indigo-500/10 border-indigo-500/10 dark:border-indigo-500/20 text-slate-800 dark:text-slate-200 font-medium shadow-[0_2px_10px_rgba(99,102,241,0.03)]'}`}>
                          <p className="line-clamp-2 leading-snug">{notif.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                    <Link to="/notifications" className="block text-center text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                      Ver todas as notificações
                    </Link>
                  </div>
                </PopoverContent>
              </Popover>

              {menu.map((item) => (
                <NavLink key={item.path} {...item} to={item.path} />
              ))}
            </nav>

            <div className="flex flex-col items-center gap-4 pt-4 mt-auto border-t border-slate-200/50 dark:border-white/10 w-10">
                 <button onClick={toggleTheme} className="text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300" title="Alternar Tema">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                 </button>
                 <button onClick={logout} className="text-slate-400 transition-colors duration-300 hover:text-rose-500" title="Sair">
                    <LogOut size={20} />
                 </button>
            </div>

          </div>
        </TooltipProvider>
    </div>
  );
}