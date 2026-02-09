"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  Database, 
  ArrowLeft, 
  Terminal, 
  Table as TableIcon, 
  Search, 
  Play, 
  RefreshCw, 
  Settings,
  ShieldCheck,
  Activity,
  ChevronRight,
  DatabaseZap,
  Edit,
  Trash2,
  Plus,
  ChevronLeft,
  ChevronRightIcon,
  FileText,
  Box
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DB {
  _id: string;
  name: string;
  type: string;
  host: string;
  port: number;
  databaseName: string;
  status: string;
}

interface TableSchema {
  fields: Array<{
    name: string;
    type: string;
    nullable?: boolean;
    default?: any;
    maxLength?: number;
    isPrimaryKey?: boolean;
  }>;
  stats?: {
    count: number;
    size?: number;
    avgObjSize?: number;
  };
}

export default function DatabaseInterfacePage() {
  const params = useParams();
  const router = useRouter();
  const [db, setDb] = useState<DB | null>(null);
  const [loading, setLoading] = useState(true);
  const [tables, setTables] = useState<string[]>([]);
  const [tablesLoading, setTablesLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("explorer");
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [tableData, setTableData] = useState<any[]>([]);
  const [tableSchema, setTableSchema] = useState<TableSchema | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [tableView, setTableView] = useState<"data" | "schema">("data");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<any>(null);
  const [editFormData, setEditFormData] = useState<any>({});
  const [columnOrder, setColumnOrder] = useState<string[]>([]);

  const fetchTables = async () => {
    setTablesLoading(true);
    try {
      const res = await fetch(`/api/databases/${params.databaseId}/explore`);
      if (res.ok) {
        const data = await res.json();
        setTables(data);
      }
    } catch (e) {
      console.error("Failed to fetch tables", e);
    } finally {
      setTablesLoading(false);
    }
  };

  const fetchTableData = async (tableName: string, page: number = 1, preserveColumnOrder: boolean = false) => {
    setDataLoading(true);
    try {
      const res = await fetch(`/api/databases/${params.databaseId}/tables/${tableName}/data?page=${page}&limit=50`);
      if (res.ok) {
        const result = await res.json();
        setTableData(result.data);
        setCurrentPage(result.pagination.page);
        setTotalPages(result.pagination.totalPages);
        
        // Set column order from first row only if not preserving existing order
        if (result.data.length > 0 && !preserveColumnOrder) {
          setColumnOrder(Object.keys(result.data[0]));
        }
      }
    } catch (e) {
      console.error("Failed to fetch table data", e);
    } finally {
      setDataLoading(false);
    }
  };

  const fetchTableSchema = async (tableName: string) => {
    try {
      const res = await fetch(`/api/databases/${params.databaseId}/tables/${tableName}/schema`);
      if (res.ok) {
        const result = await res.json();
        setTableSchema(result.schema);
      }
    } catch (e) {
      console.error("Failed to fetch table schema", e);
    }
  };

  const handleTableSelect = (tableName: string) => {
    setSelectedTable(tableName);
    setTableView("data");
    setCurrentPage(1);
    setColumnOrder([]); // Reset column order for new table
    fetchTableData(tableName, 1);
    fetchTableSchema(tableName);
  };

  const handleDeleteRow = async (row: any) => {
    if (!selectedTable) return;
    
    const where: any = {};
    if (row._id) where._id = row._id.toString();
    else if (row.id) where.id = row.id;
    
    try {
      const res = await fetch(`/api/databases/${params.databaseId}/tables/${selectedTable}/rows`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ where }),
      });
      
      if (res.ok) {
        fetchTableData(selectedTable, currentPage, true);
      }
    } catch (e) {
      console.error("Failed to delete row", e);
    }
  };

  const handleEditRow = (row: any) => {
    setEditingRow(row);
    setEditFormData({ ...row });
    setEditModalOpen(true);
  };

  const handleUpdateRow = async () => {
    if (!selectedTable || !editingRow) return;
    
    const where: any = {};
    if (editingRow._id) where._id = editingRow._id.toString();
    else if (editingRow.id) where.id = editingRow.id;
    
    // Remove the ID field from update data
    const updateData = { ...editFormData };
    delete updateData._id;
    delete updateData.id;
    
    try {
      const res = await fetch(`/api/databases/${params.databaseId}/tables/${selectedTable}/rows`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ where, data: updateData }),
      });
      
      if (res.ok) {
        setEditModalOpen(false);
        setEditingRow(null);
        setEditFormData({});
        fetchTableData(selectedTable, currentPage, true);
      }
    } catch (e) {
      console.error("Failed to update row", e);
    }
  };

  const handleFormChange = (field: string, value: any) => {
    setEditFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const fetchDb = async () => {
      try {
        const res = await fetch(`/api/databases/${params.databaseId}`);
        if (res.ok) {
          const data = await res.json();
          setDb(data);
          fetchTables();
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    if (params.databaseId) fetchDb();
  }, [params.databaseId]);

  if (loading) {
    return (
      <div className="h-screen bg-[#020617] flex items-center justify-center">
        <RefreshCw className="h-10 w-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (!db) {
    return (
      <div className="h-screen bg-[#020617] p-12 text-white">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to Fleet
        </button>
        <h1 className="text-4xl font-black italic uppercase italic">404: Node Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-white/5 bg-[#020617]/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => router.push("/databases")}
              className="p-3 glass-button rounded-xl text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="h-10 w-px bg-white/10" />
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <DatabaseZap className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-black text-xl tracking-tighter uppercase flex items-center gap-3">
                  {db.name}
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">ONLINE</span>
                </h1>
                <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">{db.type} // {db.host}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Encrypted Tunnel Active</span>
             </div>
             <button 
                onClick={() => router.push(`/databases/${params.databaseId}/analytics`)}
                className="flex items-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all shadow-xl shadow-blue-600/20 active:scale-95"
              >
                <Activity className="h-4 w-4" />
                <span className="text-xs uppercase tracking-widest">Analytics</span>
              </button>
             <button className="p-3 glass-button rounded-xl text-slate-400 hover:text-white">
                <Settings className="h-4 w-4" />
             </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Explorer */}
        <div className="w-80 border-r border-white/5 flex flex-col bg-white/[0.01]">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Node Explorer</h3>
              <RefreshCw 
                onClick={fetchTables}
                className={cn("h-3 w-3 text-slate-600 hover:text-white cursor-pointer", tablesLoading && "animate-spin")} 
              />
            </div>
            <div className="space-y-1">
               {tablesLoading ? (
                 <div className="p-4 text-xs font-bold text-slate-600 animate-pulse uppercase tracking-widest">Scanning Nodes...</div>
               ) : tables.length > 0 ? (
                 tables.map((col) => (
                   <button 
                     key={col} 
                     onClick={() => handleTableSelect(col)}
                     className={cn(
                       "w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all group",
                       selectedTable === col ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:text-white"
                     )}
                   >
                      <TableIcon className={cn("h-4 w-4 transition-colors", selectedTable === col ? "text-blue-400" : "group-hover:text-blue-400")} />
                      <span className="text-sm font-bold tracking-tight">{col}</span>
                      <ChevronRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                   </button>
                 ))
               ) : (
                 <div className="p-4 text-xs font-bold text-slate-600 uppercase tracking-widest italic">No tables found</div>
               )}
            </div>
          </div>
          <div className="mt-auto p-6 border-t border-white/5">
             <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/10">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Storage Usage</p>
                <div className="h-1.5 w-full bg-blue-500/10 rounded-full overflow-hidden mb-2">
                   <div className="h-full w-2/3 bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                </div>
                <p className="text-[10px] text-slate-500 font-bold">1.2 GB / 2.0 GB</p>
             </div>
          </div>
        </div>

        {/* Console / Interaction Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#020617]">
          {/* Tabs */}
          <div className="p-4 flex gap-4 border-b border-white/5">
             {[
               { id: 'explorer', icon: Search, label: 'Data Explorer' },
               { id: 'query', icon: Terminal, label: 'Visual Query Engine' },
               { id: 'stats', icon: Activity, label: 'Node Health' },
             ].map((tab) => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id)}
                 className={cn(
                   "flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all",
                   activeTab === tab.id ? "bg-white/10 text-white shadow-xl" : "text-slate-500 hover:text-white"
                 )}
               >
                 <tab.icon className="h-4 w-4" />
                 {tab.label}
               </button>
             ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-8 overflow-auto">
             {activeTab === 'query' ? (
               <div className="space-y-6">
                 <div className="p-6 glass-card border-blue-500/20">
                    <div className="flex items-center justify-between mb-4">
                       <span className="text-xs font-black text-blue-400 uppercase tracking-widest">Interactive Playground</span>
                       <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                          <Play className="h-3 w-3" /> Run Query
                       </button>
                    </div>
                    <div className="h-64 bg-black/40 rounded-2xl p-6 font-mono text-sm border border-white/5 focus-within:border-blue-500/50 transition-colors">
                       <div className="flex gap-4">
                          <span className="text-slate-700">1</span>
                          <span className="text-blue-300">db</span>.<span className="text-emerald-300">users</span>.<span className="text-amber-300">find</span>(&#123;
                       </div>
                       <div className="flex gap-4">
                          <span className="text-slate-700">2</span>
                          <span className="ml-4 text-rose-300">status</span>: <span className="text-emerald-300">"active"</span>,
                       </div>
                       <div className="flex gap-4">
                          <span className="text-slate-700">3</span>
                          <span className="ml-4 text-rose-300">role</span>: <span className="text-emerald-300">"admin"</span>
                       </div>
                       <div className="flex gap-4">
                          <span className="text-slate-700">4</span>
                          &#125;)<span className="text-slate-500">.limit(50)</span>
                       </div>
                       <div className="animate-pulse w-1 h-5 bg-blue-500 ml-4 inline-block translate-y-1" />
                    </div>
                 </div>

                 <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">Output Stream</h3>
                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 font-mono text-xs text-slate-400 italic">
                       // Expected results will appear here after query execution.
                    </div>
                 </div>
               </div>
             ) : activeTab === 'explorer' ? (
               selectedTable ? (
                 <div className="space-y-6">
                    {/* Table Header */}
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-4">
                          <button
                            onClick={() => setSelectedTable(null)}
                            className="p-2 glass-button rounded-xl"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                          <div>
                            <h2 className="text-3xl font-black tracking-tighter uppercase italic">{selectedTable}</h2>
                            <p className="text-xs text-slate-500 font-bold tracking-widest uppercase mt-1">
                              {tableSchema?.stats?.count || 0} rows
                            </p>
                          </div>
                       </div>
                       <div className="flex gap-3">
                          <button
                            onClick={() => setTableView(tableView === "data" ? "schema" : "data")}
                            className="flex items-center gap-2 px-4 py-2 glass-button rounded-xl text-xs font-black uppercase tracking-widest"
                          >
                            {tableView === "data" ? <FileText className="h-4 w-4" /> : <Box className="h-4 w-4" />}
                            {tableView === "data" ? "Schema" : "Data"}
                          </button>
                          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                            <Plus className="h-4 w-4" /> Insert Row
                          </button>
                       </div>
                    </div>

                    {tableView === "schema" ? (
                      /* Schema View */
                      <div className="glass-card p-6">
                         <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Table Structure</h3>
                         <div className="space-y-2">
                            {tableSchema?.fields.map((field, idx) => (
                              <div key={idx} className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl hover:bg-white/5 transition-all">
                                 <div className="flex items-center gap-4">
                                    <span className="text-sm font-bold text-white">{field.name}</span>
                                    {field.isPrimaryKey && (
                                      <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20 font-black uppercase tracking-widest">
                                        Primary Key
                                      </span>
                                    )}
                                 </div>
                                 <div className="flex items-center gap-6 text-xs text-slate-400">
                                    <span className="font-mono">{field.type}</span>
                                    {field.maxLength && <span>Length: {field.maxLength}</span>}
                                    <span>{field.nullable ? "NULL" : "NOT NULL"}</span>
                                 </div>
                              </div>
                            ))}
                         </div>
                      </div>
                    ) : (
                      /* Data View */
                      <>
                        {dataLoading ? (
                          <div className="flex items-center justify-center h-96">
                            <RefreshCw className="h-10 w-10 text-blue-500 animate-spin" />
                          </div>
                        ) : tableData.length > 0 ? (
                          <>
                            <div className="glass-card overflow-x-auto">
                               <table className="w-full">
                                  <thead>
                                     <tr className="border-b border-white/5">
                                        {columnOrder.map((key) => (
                                          <th key={key} className="text-left p-4 text-xs font-black uppercase tracking-widest text-slate-500">
                                            {key}
                                          </th>
                                        ))}
                                        <th className="text-right p-4 text-xs font-black uppercase tracking-widest text-slate-500">
                                          Actions
                                        </th>
                                     </tr>
                                  </thead>
                                  <tbody>
                                     {tableData.map((row, idx) => (
                                       <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                          {columnOrder.map((key) => (
                                            <td key={key} className="p-4 text-sm font-mono text-slate-300">
                                              {typeof row[key] === 'object' && row[key] !== null 
                                                ? JSON.stringify(row[key]).substring(0, 50) + '...' 
                                                : String(row[key] ?? '').substring(0, 100)}
                                            </td>
                                          ))}
                                          <td className="p-4 text-right">
                                             <div className="flex items-center justify-end gap-2">
                                                <button 
                                                  onClick={() => handleEditRow(row)}
                                                  className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-400 hover:text-blue-300 transition-all"
                                                >
                                                   <Edit className="h-4 w-4" />
                                                </button>
                                                <button 
                                                  onClick={() => handleDeleteRow(row)}
                                                  className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 hover:text-red-300 transition-all"
                                                >
                                                   <Trash2 className="h-4 w-4" />
                                                </button>
                                             </div>
                                          </td>
                                       </tr>
                                     ))}
                                  </tbody>
                               </table>
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between">
                               <p className="text-xs text-slate-500 font-bold">
                                  Page {currentPage} of {totalPages}
                               </p>
                               <div className="flex gap-2">
                                  <button
                                    onClick={() => {
                                      if (currentPage > 1 && selectedTable) {
                                        fetchTableData(selectedTable, currentPage - 1, true);
                                      }
                                    }}
                                    disabled={currentPage === 1}
                                    className="p-2 glass-button rounded-xl disabled:opacity-30 disabled:cursor-not-allowed"
                                  >
                                    <ChevronLeft className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (currentPage < totalPages && selectedTable) {
                                        fetchTableData(selectedTable, currentPage + 1, true);
                                      }
                                    }}
                                    disabled={currentPage === totalPages}
                                    className="p-2 glass-button rounded-xl disabled:opacity-30 disabled:cursor-not-allowed"
                                  >
                                    <ChevronRightIcon className="h-4 w-4" />
                                  </button>
                               </div>
                            </div>
                          </>
                        ) : (
                          <div className="py-20 bg-white/[0.01] border border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center opacity-50">
                             <TableIcon className="h-12 w-12 text-slate-700 mb-4" />
                             <p className="text-sm font-black uppercase tracking-widest">No data in this table</p>
                          </div>
                        )}
                      </>
                    )}
                 </div>
               ) : (
               <div className="space-y-8">
                  <div className="flex items-center justify-between">
                     <h2 className="text-3xl font-black tracking-tighter uppercase italic">Collections Overview</h2>
                     <div className="flex gap-3">
                        <input className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-blue-500 transition-all w-64" placeholder="Filter entities..." />
                        <button 
                          onClick={fetchTables}
                          className="p-2.5 glass-button rounded-xl"
                        >
                          <RefreshCw className={cn("h-4 w-4 text-slate-400", tablesLoading && "animate-spin")} />
                        </button>
                     </div>
                  </div>

                  <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                     {tables.map(entity => (
                        <div key={entity} className="p-8 glass-card hover:border-blue-500/30 transition-all cursor-pointer group">
                           <div className="flex items-center justify-between mb-6">
                              <div className="p-3 bg-white/5 rounded-xl group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-all">
                                 <TableIcon className="h-6 w-6" />
                              </div>
                              <span className="text-[10px] font-black text-slate-600 bg-white/5 px-2 py-0.5 rounded uppercase tracking-widest font-mono">Entity</span>
                           </div>
                           <h4 className="text-xl font-black uppercase tracking-tight group-hover:text-blue-400 transition-colors mb-2">{entity}</h4>
                           <div className="flex items-center gap-6">
                              <div>
                                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Status</p>
                                 <p className="text-lg font-black tracking-tighter text-emerald-500">READY</p>
                              </div>
                              <div className="h-8 w-px bg-white/5" />
                              <div>
                                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Index Count</p>
                                 <p className="text-lg font-black tracking-tighter">--</p>
                              </div>
                           </div>
                        </div>
                     ))}
                     {tables.length === 0 && !tablesLoading && (
                       <div className="col-span-full py-20 bg-white/[0.01] border border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center opacity-50">
                          <TableIcon className="h-12 w-12 text-slate-700 mb-4" />
                          <p className="text-sm font-black uppercase tracking-widest">No entities found in schema</p>
                       </div>
                     )}
                  </div>
               </div>
               )
             ) : (
               <div className="h-96 flex flex-col items-center justify-center opacity-40">
                  <Activity className="h-16 w-16 text-blue-500 mb-4 animate-pulse" />
                  <p className="text-sm font-black uppercase tracking-widest">Real-time Node Telemetry OFFLINE</p>
                  <p className="text-xs text-slate-500 mt-2">Initialize Prometheus bridge to see performance metrics.</p>
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10">
              <h2 className="text-2xl font-black tracking-tighter uppercase italic text-white">
                Edit Row
              </h2>
              <p className="text-xs text-slate-500 font-bold tracking-widest uppercase mt-1">
                {selectedTable}
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              <div className="space-y-4">
                {editFormData && Object.keys(editFormData).map((key) => {
                  const isIdField = key === '_id' || key === 'id';
                  const fieldValue = editFormData[key];
                  const isObject = typeof fieldValue === 'object' && fieldValue !== null;

                  return (
                    <div key={key}>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
                        {key}
                        {isIdField && (
                          <span className="ml-2 text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20">
                            Read Only
                          </span>
                        )}
                      </label>
                      {isObject ? (
                        <textarea
                          value={JSON.stringify(fieldValue, null, 2)}
                          onChange={(e) => {
                            try {
                              const parsed = JSON.parse(e.target.value);
                              handleFormChange(key, parsed);
                            } catch {
                              // Invalid JSON, keep as string for now
                            }
                          }}
                          disabled={isIdField}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-white outline-none focus:border-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          rows={3}
                        />
                      ) : (
                        <input
                          type="text"
                          value={fieldValue ?? ''}
                          onChange={(e) => handleFormChange(key, e.target.value)}
                          disabled={isIdField}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-white outline-none focus:border-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => {
                  setEditModalOpen(false);
                  setEditingRow(null);
                  setEditFormData({});
                }}
                className="px-6 py-3 glass-button rounded-xl text-xs font-black uppercase tracking-widest transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateRow}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 active:scale-95"
              >
                Update Row
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
