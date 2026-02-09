"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Globe, Database, Server, RefreshCw, MoreVertical, Terminal, Cpu, DatabaseZap, Edit, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const DB_TYPES = [
  { id: "mongodb", name: "MongoDB", port: 27017, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { id: "postgresql", name: "PostgreSQL", port: 5432, color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: "mysql", name: "MySQL", port: 3306, color: "text-orange-500", bg: "bg-orange-500/10" },
  { id: "mssql", name: "MS SQL", port: 1433, color: "text-red-500", bg: "bg-red-500/10" },
  { id: "redis", name: "Redis", port: 6379, color: "text-rose-500", bg: "bg-rose-500/10" },
];

interface DB {
  _id: string;
  name: string;
  type: string;
  host?: string;
  port?: number;
  databaseName: string;
  connectionString?: string;
  status: string;
}

export default function DatabasesPage() {
  const router = useRouter();
  const [databases, setDatabases] = useState<DB[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [connectionMode, setConnectionMode] = useState<"uri" | "params">("uri");
  const [formData, setFormData] = useState({
    name: "",
    host: "",
    port: 27017,
    username: "",
    password: "",
    databaseName: "",
    connectionString: "",
    type: "mongodb"
  });

  const handleTypeChange = (type: string) => {
    const selectedType = DB_TYPES.find(t => t.id === type);
    setFormData({
      ...formData,
      type,
      port: selectedType ? selectedType.port : formData.port
    });
  };

  const fetchDbs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/databases");
      const data = await res.json();
      setDatabases(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDbs();
  }, []);

  const handleEdit = (db: DB) => {
    setEditMode(true);
    setEditingId(db._id);
    setFormData({
      name: db.name,
      host: db.host || "",
      port: db.port || 27017,
      username: "",
      password: "",
      databaseName: db.databaseName,
      connectionString: db.connectionString || "",
      type: db.type
    });
    setConnectionMode(db.connectionString ? "uri" : "params");
    setShowAddModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Prepare payload based on connection mode
      const payload: any = {
        name: formData.name,
        type: formData.type,
        databaseName: formData.databaseName,
      };

      if (connectionMode === "uri") {
        payload.connectionString = formData.connectionString;
      } else {
        payload.host = formData.host;
        payload.port = formData.port;
        payload.username = formData.username;
        payload.password = formData.password;
      }

      const url = editMode ? `/api/databases/${editingId}` : "/api/databases";
      const method = editMode ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setShowAddModal(false);
        setEditMode(false);
        setEditingId(null);
        setFormData({ 
          name: "", 
          host: "", 
          port: 27017, 
          username: "",
          password: "",
          databaseName: "", 
          connectionString: "",
          type: "mongodb" 
        });
        fetchDbs();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this database?")) return;
    try {
      const res = await fetch(`/api/databases/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchDbs();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500">Database Fleet</h2>
          <p className="text-slate-500 font-medium text-lg">Inventory of all your connected remote datastores.</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={fetchDbs}
            className="p-4 glass-button rounded-2xl group"
          >
            <RefreshCw className={cn("h-5 w-5 text-slate-400 group-hover:text-white transition-all", loading && "animate-spin")} />
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all shadow-xl shadow-blue-600/20 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            Connect Cluster
          </button>
        </div>
      </div>

      {loading && databases.length === 0 ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-80 glass-card animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {databases.map((db, i) => (
              <motion.div 
                key={db._id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => router.push(`/databases/${db._id}`)}
                className="p-8 glass-card hover:border-blue-500/30 transition-all group relative overflow-hidden cursor-pointer active:scale-[0.98]"
              >
                <div className="absolute top-0 right-0 p-6 z-10">
                   <button 
                     onClick={(e) => {
                       e.stopPropagation();
                       // Add popover or context menu logic here if needed
                     }}
                     className="p-2 hover:bg-white/5 rounded-xl text-slate-500 hover:text-white transition-colors"
                   >
                      <MoreVertical className="h-5 w-5" />
                   </button>
                </div>

                <div className="flex items-center gap-5 mb-10">
                  <div className={cn(
                    "p-4 rounded-[1.25rem] border group-hover:scale-110 transition-transform duration-500",
                    DB_TYPES.find(t => t.id === db.type)?.bg || "bg-blue-500/10",
                    DB_TYPES.find(t => t.id === db.type)?.color || "text-blue-400",
                    DB_TYPES.find(t => t.id === db.type) ? `border-${DB_TYPES.find(t => t.id === db.type)?.id}-500/10` : "border-blue-500/10"
                  )}>
                    <DatabaseZap className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn(
                        "text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded",
                        DB_TYPES.find(t => t.id === db.type)?.bg || "bg-slate-500/10",
                        DB_TYPES.find(t => t.id === db.type)?.color || "text-slate-500"
                      )}>
                        {db.type}
                      </span>
                    </div>
                    <h3 className="font-black text-2xl tracking-tight group-hover:text-blue-400 transition-colors uppercase">{db.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                       <div className={cn("w-2 h-2 rounded-full", db.status === "online" ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{db.status}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5 group-hover:bg-white/[0.04] transition-colors">
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
                       Endpoint
                    </div>
                    <p className="text-xs font-mono text-slate-300 truncate font-bold">
                      {db.host || db.connectionString || "N/A"}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Instance</div>
                      <p className="text-xs font-mono text-white font-bold">{db.databaseName}</p>
                    </div>
                    <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Port</div>
                      <p className="text-xs font-mono text-white font-bold">{db.port}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button className="flex-1 py-4 glass-button rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-blue-600 group-hover:text-white transition-all">
                    Interface
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/databases/${db._id}/analytics`);
                    }}
                    className="p-4 bg-purple-500/5 hover:bg-purple-500 text-purple-500 hover:text-white rounded-2xl transition-all border border-purple-500/10 active:scale-90"
                    title="View Analytics"
                  >
                    <BarChart3 className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(db);
                    }}
                    className="p-4 bg-blue-500/5 hover:bg-blue-500 text-blue-500 hover:text-white rounded-2xl transition-all border border-blue-500/10 active:scale-90"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(db._id);
                    }}
                    className="p-4 bg-red-500/5 hover:bg-red-500 text-red-500 hover:text-white rounded-2xl transition-all border border-red-500/10 active:scale-90"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {databases.length === 0 && !loading && (
            <div className="col-span-full py-32 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[3rem] bg-white/[0.01]">
                <div className="p-8 bg-white/5 rounded-full mb-8">
                  <Database className="h-16 w-16 text-slate-600" />
                </div>
                <h3 className="text-3xl font-black tracking-tight mb-2 text-slate-300 uppercase">Vault is empty</h3>
                <p className="text-slate-500 mb-10 max-w-sm text-center font-medium">Connect your first remote datastore to start monitoring infrastructure throughput.</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] transition-all shadow-2xl shadow-blue-600/20 active:scale-95"
                >
                  Connect Now
                </button>
            </div>
          )}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-[#020617]/90 backdrop-blur-xl flex items-center justify-center z-[100] p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-[#0f172a] border border-white/10 p-10 rounded-[3rem] shadow-2xl w-full max-w-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
            <div className="mb-10 text-center">
              <h3 className="text-4xl font-black tracking-tighter mb-4">{editMode ? "Update Datastore" : "Connect Datastore"}</h3>
              <p className="text-slate-400 font-medium">{editMode ? "Modify your database connection configuration." : "Provision a secure tunnel to your remote cluster."}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Select Engine</label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {DB_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => handleTypeChange(type.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2",
                        formData.type === type.id 
                          ? cn("bg-white/10 border-blue-500 shadow-lg shadow-blue-500/10", type.color)
                          : "bg-white/5 border-white/5 text-slate-500 hover:bg-white/[0.08]"
                      )}
                    >
                      <DatabaseZap className="h-5 w-5" />
                      <span className="text-[9px] font-black uppercase tracking-widest">{type.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 p-1 bg-white/5 rounded-2xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setConnectionMode("uri")}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    connectionMode === "uri" ? "bg-white/10 text-white shadow-lg" : "text-slate-500 hover:text-white"
                  )}
                >
                  Connection URI
                </button>
                <button
                  type="button"
                  onClick={() => setConnectionMode("params")}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    connectionMode === "params" ? "bg-white/10 text-white shadow-lg" : "text-slate-500 hover:text-white"
                  )}
                >
                  Structured Params
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Friendly Name</label>
                  <input
                    required
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-bold text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. ALPHA-CLUSTER"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Database Name</label>
                  <input
                    required
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-bold text-sm"
                    value={formData.databaseName}
                    onChange={(e) => setFormData({ ...formData, databaseName: e.target.value })}
                    placeholder="e.g. prod_db"
                  />
                </div>
              </div>

              {connectionMode === "uri" ? (
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Connection string</label>
                  <input
                    required
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-mono font-bold text-sm"
                    value={formData.connectionString}
                    onChange={(e) => setFormData({ ...formData, connectionString: e.target.value })}
                    placeholder={
                      formData.type === "mongodb" ? "mongodb+srv://user:pass@host.net" :
                      formData.type === "postgresql" ? "postgresql://user:pass@host:5432/db" : "Enter URI..."
                    }
                  />
                </div>
              ) : (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2 space-y-3">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Host / Endpoint</label>
                        <input
                          required
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-mono font-bold text-sm"
                          value={formData.host}
                          onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                          placeholder="localhost"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Port</label>
                        <input
                          required
                          type="number"
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-mono font-bold text-sm"
                          value={formData.port}
                          onChange={(e) => setFormData({ ...formData, port: parseInt(e.target.value) })}
                        />
                      </div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Username</label>
                        <input
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-bold text-sm"
                          value={formData.username}
                          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                          placeholder="admin"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Password</label>
                        <input
                          type="password"
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-all font-bold text-sm"
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          placeholder="••••••••"
                        />
                      </div>
                   </div>
                </div>
              )}
              
              <div className="flex gap-6 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditMode(false);
                    setEditingId(null);
                  }}
                  className="flex-1 py-5 glass-button rounded-2xl text-[10px] font-black uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-blue-600/30 hover:bg-blue-500 transition-all"
                >
                  {editMode ? "Update Connection" : "Initiate Handshake"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
