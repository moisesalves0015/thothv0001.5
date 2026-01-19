
import React from 'react';
import { User, Shield, Award, MapPin } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-[30px] mt-0 animate-in fade-in duration-500">
      <div className="thoth-page-header">
        <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 tracking-tight leading-tight">
          Meu Perfil
        </h1>
        <p className="text-slate-500 text-sm">Gerencie suas informações públicas e conquistas.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel rounded-3xl p-8 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <img 
                src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.displayName || 'Thoth'}`} 
                className="w-32 h-32 rounded-full border-4 border-white shadow-xl" 
                alt="Avatar" 
              />
              <div className="absolute bottom-1 right-1 w-8 h-8 bg-[#006c55] rounded-full border-4 border-white flex items-center justify-center text-white">
                <Shield size={14} />
              </div>
            </div>
            <h2 className="text-2xl font-black text-slate-900">{user?.displayName || "Estudante"}</h2>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">{user?.email}</p>
            
            <div className="flex items-center gap-2 mt-4 text-slate-500">
              <MapPin size={14} />
              <span className="text-xs font-bold uppercase tracking-tighter">Campus Central</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="glass-panel rounded-3xl p-8 border-dashed border-2 border-slate-200">
            <h3 className="text-xs font-black uppercase text-slate-400 tracking-[0.2em] mb-6">Resumo de Atividade</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-white/50 rounded-2xl border border-white flex items-center gap-4">
                <div className="w-12 h-12 bg-[#006c55]/10 rounded-xl flex items-center justify-center text-[#006c55]">
                  <Award size={24} />
                </div>
                <div>
                  <span className="text-2xl font-black text-slate-900">12</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Emblemas</p>
                </div>
              </div>
              <div className="p-6 bg-white/50 rounded-2xl border border-white flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                  <User size={24} />
                </div>
                <div>
                  <span className="text-2xl font-black text-slate-900">342</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Conexões</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
