
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Calendar,
    Search,
    Briefcase,
    ChevronLeft,
    ChevronRight,
    Printer,
    GraduationCap
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
    const navigate = useNavigate();
    const menuItems = [
        { icon: LayoutDashboard, label: 'Página Inicial', path: '/home' },
        { icon: GraduationCap, label: 'Estudos', path: '/estudos' },
        { icon: BookOpen, label: 'Disciplinas', path: '/disciplinas' },
        { icon: Users, label: 'Conexões', path: '/conexoes' },
        { icon: Calendar, label: 'Eventos', path: '/eventos' },
        { icon: Search, label: 'Pesquisas', path: '/pesquisas' },
        { icon: Briefcase, label: 'Vagas', path: '/vagas' },
    ];

    return (
        <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} hidden lg:flex`}>
            {/* Cabeçalho do Sidebar */}
            <div className="sidebar-header">
                <div className="sidebar-logo">thoth</div>
                <button
                    className="sidebar-toggle"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    aria-label={isCollapsed ? "Expandir sidebar" : "Recolher sidebar"}
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            {/* Menu de Navegação */}
            <nav className="sidebar-nav">
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    
                    return (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) => 
                              `sidebar-item ${isActive ? 'active' : ''}`
                            }
                        >
                            <div className="sidebar-item-content">
                                <Icon className="sidebar-icon" size={18} />
                                {!isCollapsed && (
                                    <span className="sidebar-item-label">{item.label}</span>
                                )}
                            </div>
                            <div className="active-indicator hidden" />
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-profile">
                <button 
                  onClick={() => navigate('/printers/login')}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 transition-colors group"
                >
                    <div className="w-10 h-10 rounded-lg bg-[#006c55]/10 flex items-center justify-center text-[#006c55] group-hover:bg-[#006c55] group-hover:text-white transition-all">
                        <Printer size={18} />
                    </div>
                    {!isCollapsed && (
                        <div className="flex flex-col text-left">
                            <span className="text-xs font-black text-slate-900 leading-none">Área Gráfica</span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">Portal Parceiro</span>
                        </div>
                    )}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
