import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Edit, Trash2, FileText } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

const DataTable = ({
  data = [],
  columns = [],
  onEdit,
  onDelete,
  customActions = [],
  searchable = true,
  itemsPerPage = 10,
  loading = false,
  emptyMessage = 'No data available'
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const dataArray = Array.isArray(data) ? data : [];

  const filteredData = dataArray.filter(item =>
    columns.some(column => {
      if (!column.accessor) return false; // Skip columns without accessor
      const value = column.accessor.split('.').reduce((obj, key) => obj?.[key], item);
      return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
    })
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-white rounded-2xl border border-slate-100">
        <LoadingSpinner size="lg" text="Loading data..." />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {searchable && (
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400 text-sm transition-all duration-300 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-500/10 focus:outline-none hover:border-slate-300"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50/80">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-5 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider"
                  >
                    {column.header}
                  </th>
                ))}
                {(onEdit || onDelete || customActions.length > 0) && (
                  <th className="px-5 py-3.5 text-left text-[0.6875rem] font-semibold text-slate-400 uppercase tracking-wider">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginatedData.length > 0 ? (
                paginatedData.map((item, index) => (
                  <tr key={item._id || index} className="hover:bg-indigo-50/30 transition-colors duration-150 border-2 bg-black/5 rounded-lg">
                    {columns.map((column) => (
                      <td key={column.key} className="px-5 py-4 whitespace-nowrap text-sm text-slate-700">
                        {column.render
                          ? column.render(item)
                          : column.accessor.split('.').reduce((obj, key) => obj?.[key], item) || 'N/A'
                        }
                      </td>
                    ))}
                    {(onEdit || onDelete || customActions.length > 0) && (
                      <td className="px-5 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-1">
                          {customActions.map((action, actionIndex) => {
                            const IconComponent = action.icon;
                            return (
                              <button
                                key={actionIndex}
                                onClick={() => action.onClick(item)}
                                className={action.className || "p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all duration-200"}
                                title={action.label}
                              >
                                <IconComponent className="h-4 w-4" />
                              </button>
                            );
                          })}
                          {onEdit && (
                            <button
                              onClick={() => onEdit(item)}
                              className="p-2 text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={() => onDelete(item)}
                              className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + (onEdit || onDelete || customActions.length > 0 ? 1 : 0)}
                    className="px-5 py-12 text-center"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                        <FileText className="h-6 w-6 text-slate-300" />
                      </div>
                      <p className="text-sm text-slate-400 font-medium">{emptyMessage}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-xs font-medium text-slate-400">
            Showing <span className="text-slate-600">{startIndex + 1}</span> to <span className="text-slate-600">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="text-slate-600">{filteredData.length}</span>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + Math.max(1, currentPage - 2);
              if (page > totalPages) return null;
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`min-w-[32px] h-8 text-xs font-semibold rounded-lg transition-all duration-200 ${currentPage === page
                      ? 'text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  style={currentPage === page ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)' } : {}}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;