import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Search,
  Trash2,
  ExternalLink,
  Calendar,
  Tag,
} from 'lucide-react';
import {
  Button,
  Card,
  Input,
  Select,
  EmptyState,
  Modal,
  CircularProgress,
} from '../components/ui';
import { StartupPlan } from '../types';
import { getSavedStartupPlans, deleteStartupPlan, searchStartupPlans } from '../services/api';
import { formatDate, truncateText, cn, getSuccessColor } from '../utils/helpers';
import { CATEGORIES } from '../utils/constants';

export const SavedIdeasPage: React.FC = () => {
  const navigate = useNavigate();
  const [plans, setPlans] = useState<StartupPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'score'>('newest');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [deleteModal, setDeleteModal] = useState<string | null>(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const data = await getSavedStartupPlans();
      setPlans(data);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const data = await searchStartupPlans(query);
      setPlans(data.filter((p) => p.isSaved));
    } else {
      fetchPlans();
    }
  };

  const handleDelete = useCallback(async (id: string) => {
    const success = await deleteStartupPlan(id);
    if (success) {
      setPlans((prev) => prev.filter((p) => p.id !== id));
      setDeleteModal(null);
    }
  }, []);

  const filteredAndSortedPlans = plans
    .filter((p) => !categoryFilter || p.startupCategory === categoryFilter)
    .sort((a, b) => {
      if (sortOrder === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortOrder === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return b.successScore - a.successScore;
    });

  return (
    <div className="py-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600">
              <Bookmark className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Saved Ideas</h1>
              <p className="text-gray-500">Your bookmarked startup plans</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search saved ideas..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              options={[
                { value: '', label: 'All Categories' },
                ...CATEGORIES.map((c) => ({ value: c, label: c })),
              ]}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full md:w-48"
            />

            <Select
              options={[
                { value: 'newest', label: 'Newest First' },
                { value: 'oldest', label: 'Oldest First' },
                { value: 'score', label: 'Highest Score' },
              ]}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
              className="w-full md:w-40"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-white dark:bg-gray-800 animate-pulse"
              />
            ))}
          </div>
        ) : filteredAndSortedPlans.length === 0 ? (
          <EmptyState
            icon={<Bookmark className="w-12 h-12" />}
            title={searchQuery ? 'No results found' : 'No saved ideas yet'}
            description={
              searchQuery
                ? 'Try adjusting your search or filters'
                : 'Generate and save startup plans to see them here'
            }
            action={
              !searchQuery && (
                <Button onClick={() => navigate('/generator')}>
                  Generate New Plan
                </Button>
              )
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedPlans.map((plan) => (
              <Card key={plan.id} className="group relative" padding="none">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <CircularProgress value={plan.successScore} size="sm" />
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {plan.startupName}
                        </h3>
                        <p className="text-sm text-gray-500">{plan.startupCategory}</p>
                      </div>
                    </div>
                    <span className={cn('text-sm font-medium', getSuccessColor(plan.successScore))}>
                      {plan.successScore}%
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-4">
                    "{truncateText(plan.tagline, 60)}"
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(plan.createdAt).split(',')[0]}
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {plan.businessType}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/dashboard?id=${plan.id}`)}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteModal(plan.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Modal
          isOpen={!!deleteModal}
          onClose={() => setDeleteModal(null)}
          title="Delete Startup Plan"
          size="sm"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Are you sure you want to delete this startup plan? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setDeleteModal(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => deleteModal && handleDelete(deleteModal)}>
              Delete
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};
