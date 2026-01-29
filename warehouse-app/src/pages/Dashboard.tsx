import { Link } from 'react-router-dom';
import { 
  Package, 
  PackagePlus, 
  PackageMinus, 
  Search, 
  Container,
  Wrench,
  AlertTriangle,
  Activity
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { DashboardStats } from '@/types';
import { useState, useEffect } from 'react';

export function Dashboard() {
  const userData = useAuthStore((state) => state.userData);
  const [stats, setStats] = useState<DashboardStats>({
    available: 0,
    rented: 0,
    damaged: 0,
    inRepair: 0,
  });

  // In una vera implementazione, questi dati verrebbero da Firestore
  useEffect(() => {
    // Mock data per demo
    setStats({
      available: 152,
      rented: 45,
      damaged: 8,
      inRepair: 3,
    });
  }, []);

  const isWarehouse = userData?.role === 'warehouse' || userData?.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                🏢 Warehouse App
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Benvenuto, {userData?.displayName}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Activity size={20} className="text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">📊 Stato Magazzino</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              value={stats.available}
              label="Disponibili"
              color="green"
              icon={<Package size={24} />}
            />
            <StatCard
              value={stats.rented}
              label="In Noleggio"
              color="yellow"
              icon={<PackageMinus size={24} />}
            />
            <StatCard
              value={stats.damaged}
              label="Danneggiati"
              color="red"
              icon={<AlertTriangle size={24} />}
            />
            <StatCard
              value={stats.inRepair}
              label="In Riparazione"
              color="orange"
              icon={<Wrench size={24} />}
            />
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">⚠️ Alerts</h2>
          <div className="space-y-3">
            <AlertCard
              type="error"
              title="Evento #234 - INCOMPLETO"
              description="Mancanti: 3 materiali"
              link="/events/234"
            />
            <AlertCard
              type="warning"
              title="5 materiali in riparazione da più di 7 giorni"
              description="Verificare stato riparazioni"
              link="/repairs"
            />
          </div>
        </div>

        {/* Main Actions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Azioni Principali</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {isWarehouse && (
              <>
                <ActionButton
                  to="/checkout"
                  icon={<PackagePlus size={32} />}
                  title="USCITA MATERIALI"
                  description="Prepara checkout per evento"
                  color="blue"
                />
                <ActionButton
                  to="/return"
                  icon={<PackageMinus size={32} />}
                  title="RIENTRO MATERIALI"
                  description="Gestisci rientro da evento"
                  color="green"
                />
              </>
            )}
            
            <ActionButton
              to="/search"
              icon={<Search size={32} />}
              title="CERCA POSIZIONE"
              description="Trova dove si trova un materiale"
              color="purple"
            />
            
            <ActionButton
              to="/containers"
              icon={<Container size={32} />}
              title="GESTISCI CONTENITORI"
              description="Sigilla e gestisci bauli"
              color="indigo"
            />
          </div>
        </div>

        {/* Management Links */}
        {userData?.role === 'admin' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <ManagementLink to="/repairs" icon={<Wrench size={20} />} label="Repairs" />
            <ManagementLink to="/events" icon={<Activity size={20} />} label="Eventi" />
            <ManagementLink to="/materials" icon={<Package size={20} />} label="Materiali" />
            <ManagementLink to="/reports" icon={<Activity size={20} />} label="Reports" />
            <ManagementLink to="/settings" icon={<Activity size={20} />} label="Settings" />
          </div>
        )}

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Attività Recente</h2>
          <div className="space-y-2 text-sm">
            <ActivityItem time="10:32" text="Mario checked out 15 items per Evento #042" />
            <ActivityItem time="09:15" text="Sara ha restituito 8 items (2 danneggiati) da Evento #041" />
            <ActivityItem time="08:45" text="Nuovo ticket riparazione: Shure SM58 #3" />
            <ActivityItem time="08:30" text="Evento #043 confermato - Wedding Party" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  value: number;
  label: string;
  color: 'green' | 'yellow' | 'red' | 'orange';
  icon: React.ReactNode;
}

function StatCard({ value, label, color, icon }: StatCardProps) {
  const colorClasses = {
    green: 'bg-green-50 text-green-600 border-green-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
  };

  return (
    <div className={`rounded-lg border p-4 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-3xl font-bold">{value}</div>
        <div>{icon}</div>
      </div>
      <div className="text-sm font-medium">{label}</div>
    </div>
  );
}

interface AlertCardProps {
  type: 'error' | 'warning';
  title: string;
  description: string;
  link: string;
}

function AlertCard({ type, title, description, link }: AlertCardProps) {
  const bgColor = type === 'error' ? 'bg-red-50' : 'bg-yellow-50';
  const borderColor = type === 'error' ? 'border-red-200' : 'border-yellow-200';
  const textColor = type === 'error' ? 'text-red-900' : 'text-yellow-900';

  return (
    <Link
      to={link}
      className={`block ${bgColor} border ${borderColor} rounded-lg p-4 hover:shadow-md transition-shadow`}
    >
      <div className={`font-semibold ${textColor}`}>{title}</div>
      <div className="text-sm text-gray-600 mt-1">{description}</div>
    </Link>
  );
}

interface ActionButtonProps {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'blue' | 'green' | 'purple' | 'indigo';
}

function ActionButton({ to, icon, title, description, color }: ActionButtonProps) {
  const colorClasses = {
    blue: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800',
    green: 'bg-green-600 hover:bg-green-700 active:bg-green-800',
    purple: 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800',
    indigo: 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800',
  };

  return (
    <Link
      to={to}
      className={`${colorClasses[color]} text-white rounded-lg p-6 hover:shadow-lg transition-all active:scale-95`}
    >
      <div className="flex items-center gap-4">
        <div>{icon}</div>
        <div>
          <div className="font-bold text-lg">{title}</div>
          <div className="text-sm opacity-90">{description}</div>
        </div>
      </div>
    </Link>
  );
}

interface ManagementLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

function ManagementLink({ to, icon, label }: ManagementLinkProps) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}

interface ActivityItemProps {
  time: string;
  text: string;
}

function ActivityItem({ time, text }: ActivityItemProps) {
  return (
    <div className="flex gap-3 text-gray-600 dark:text-gray-400">
      <span className="font-mono text-xs">{time}</span>
      <span>{text}</span>
    </div>
  );
}
