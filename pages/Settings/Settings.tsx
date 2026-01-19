
import React from 'react';
import { Settings as SettingsIcon, Bell, Lock, Globe, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const Settings: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  const settingsItems = [
    { icon: Bell, title: 'Notificações', desc: 'Gerencie alertas e avisos do sistema', type: 'toggle' },
    { icon: Lock, title: 'Privacidade', desc: 'Controle quem vê suas postagens e perfil', type: 'toggle' },
    { icon: Globe, title: 'Idioma e Região', desc: 'Português (Brasil)', type: 'select' },
    { icon: Moon, title: 'Modo Escuro', desc: 'Alterar tema visual da interface', type: 'theme-toggle' }
  ];

  return (
    <div className="flex flex-col gap-[30px] mt-0 animate-in fade-in duration-500">
      <div className="thoth-page-header">
        <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 tracking-tight leading-tight">
          Configurações
        </h1>
        <p className="text-slate-500 text-sm">Ajuste suas preferências de conta e segurança.</p>
      </div>

      <div className="max-w-3xl space-y-4">
        {settingsItems.map((item, idx) => (
          <div 
            key={idx} 
            className="glass-panel rounded-2xl p-6 flex items-center justify-between group hover:bg-white/60 transition-all border border-white"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-[#006c55] transition-colors">
                <item.icon size={20} />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 font-bold tracking-tighter">{item.desc}</p>
              </div>
            </div>

            {item.type === 'theme-toggle' ? (
              <button 
                onClick={toggleTheme}
                className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${isDarkMode ? 'bg-[#006c55]' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${isDarkMode ? 'left-7' : 'left-1'}`}></div>
              </button>
            ) : item.type === 'toggle' ? (
              <div className="w-12 h-6 bg-slate-200 rounded-full relative opacity-50 cursor-not-allowed">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            ) : (
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.desc}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
