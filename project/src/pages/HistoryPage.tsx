import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  FileText,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";

interface ResumeHistory {
  id: string;
  name: string;
  uploadDate: string;
  atsScore: number;
  status: "Analyzed" | "Processing" | "Failed";
}

const mockHistory: ResumeHistory[] = [
  { id: "1", name: "Senior_Frontend_Dev.pdf", uploadDate: "2024-06-28", atsScore: 89, status: "Analyzed" },
  { id: "2", name: "Full_Stack_2024.pdf", uploadDate: "2024-06-27", atsScore: 76, status: "Analyzed" },
  { id: "3", name: "React_Developer.pdf", uploadDate: "2024-06-25", atsScore: 92, status: "Analyzed" },
  { id: "4", name: "Software_Engineer.pdf", uploadDate: "2024-06-22", atsScore: 71, status: "Analyzed" },
  { id: "5", name: "Backend_Java.pdf", uploadDate: "2024-06-20", atsScore: 85, status: "Analyzed" },
  { id: "6", name: "DevOps_Engineer.pdf", uploadDate: "2024-06-18", atsScore: 68, status: "Analyzed" },
  { id: "7", name: "Data_Scientist.pdf", uploadDate: "2024-06-15", atsScore: 79, status: "Analyzed" },
  { id: "8", name: "ML_Engineer.pdf", uploadDate: "2024-06-12", atsScore: 83, status: "Analyzed" },
];

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const itemsPerPage = 5;

  const filtered = mockHistory.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = (id: string) => {
    setSelectedId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // Mock delete
    setDeleteModalOpen(false);
    setSelectedId(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100 dark:bg-green-900/20";
    if (score >= 60) return "bg-amber-100 dark:bg-amber-900/20";
    return "bg-red-100 dark:bg-red-900/20";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Resume History</h1>
        <p className="text-secondary-500 mt-1">View and manage your past resume analyses</p>
      </div>

      <Card>
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400" />
            <input
              type="text"
              placeholder="Search resumes..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">Resume</th>
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">Upload Date</th>
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">ATS Score</th>
                <th className="text-left text-sm font-medium text-secondary-500 py-3 px-4">Status</th>
                <th className="text-right text-sm font-medium text-secondary-500 py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-secondary-50 dark:hover:bg-secondary-800/30 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary-600" />
                      </div>
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-secondary-500">{item.uploadDate}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getScoreBg(item.atsScore)} ${getScoreColor(item.atsScore)}`}>
                      {item.atsScore}%
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium dark:bg-green-900/20 dark:text-green-300">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/analysis/${item.id}`}>
                        <button className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors text-secondary-500">
                          <Eye className="w-4 h-4" />
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginated.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-secondary-300 mx-auto mb-4" />
            <p className="text-secondary-500">No resumes found</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <p className="text-sm text-secondary-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filtered.length)} of{" "}
              {filtered.length} results
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-secondary-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium px-2">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-secondary-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Resume"
      >
        <p className="text-secondary-600 dark:text-secondary-400 mb-6">
          Are you sure you want to delete this resume and its analysis? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
