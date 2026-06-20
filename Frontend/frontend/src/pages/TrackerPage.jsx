import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiBriefcase, FiCheckCircle, FiClock } from 'react-icons/fi';
import KanbanBoard from '../components/tracker/KanbanBoard';
import AddApplicationModal from '../components/tracker/AddApplicationModal';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const defaultColumns = {
  applied: {
    id: 'applied',
    title: 'Applied',
    items: []
  },
  review: {
    id: 'review',
    title: 'Under Review',
    items: []
  },
  interview: {
    id: 'interview',
    title: 'Interview / Assessment',
    items: []
  },
  accepted: {
    id: 'accepted',
    title: 'Accepted & Offers',
    items: []
  },
  rejected: {
    id: 'rejected',
    title: 'Rejected / Ghosted',
    items: []
  }
};

const mapStatusToBackend = (frontendStatus) => {
  switch (frontendStatus) {
    case 'New': return 'applied';
    case 'Under Review': return 'pending';
    case 'Interview': return 'shortlisted';
    case 'Accepted': return 'accepted';
    case 'Rejected': return 'rejected';
    default: return 'applied';
  }
};

const mapApplicationToCard = (app) => {
  let frontendStatus = 'New';
  if (app.status === 'applied') frontendStatus = 'New';
  if (app.status === 'pending') frontendStatus = 'Under Review';
  if (app.status === 'shortlisted') frontendStatus = 'Interview';
  if (app.status === 'accepted') frontendStatus = 'Accepted';
  if (app.status === 'rejected') frontendStatus = 'Rejected';

  return {
    id: app.id.toString(),
    title: app.opportunity ? app.opportunity.title : 'Unknown Position',
    organization: app.opportunity ? app.opportunity.organization || 'Google' : 'Unknown Corp',
    appliedDate: new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    deadline: app.opportunity && app.opportunity.deadline ? new Date(app.opportunity.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A',
    status: frontendStatus,
    tags: app.opportunity ? [app.opportunity.type || 'Internship'] : ['Internship']
  };
};

const TrackerPage = () => {
  const { user } = useAuth();
  const [columns, setColumns] = useState(defaultColumns);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchMyApplications = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const response = await api.get('/applications/my');
      
      const newCols = {
        applied: { id: 'applied', title: 'Applied', items: [] },
        review: { id: 'review', title: 'Under Review', items: [] },
        interview: { id: 'interview', title: 'Interview / Assessment', items: [] },
        accepted: { id: 'accepted', title: 'Accepted & Offers', items: [] },
        rejected: { id: 'rejected', title: 'Rejected / Ghosted', items: [] },
      };

      response.data.forEach(app => {
        const card = mapApplicationToCard(app);
        if (app.status === 'applied') newCols.applied.items.push(card);
        else if (app.status === 'pending') newCols.review.items.push(card);
        else if (app.status === 'shortlisted') newCols.interview.items.push(card);
        else if (app.status === 'accepted') newCols.accepted.items.push(card);
        else if (app.status === 'rejected') newCols.rejected.items.push(card);
      });

      setColumns(newCols);
    } catch (err) {
      console.error("Error fetching applications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyApplications();
  }, [user]);

  // Deriving Stats from State
  const totalApps = Object.values(columns).reduce((acc, col) => acc + col.items.length, 0);
  const acceptedApps = columns.accepted.items.length;
  const pendingApps = columns.applied.items.length + columns.review.items.length + columns.interview.items.length;

  const updateStatusInDB = async (applicationId, frontendStatus) => {
    try {
      const backendStatus = mapStatusToBackend(frontendStatus);
      await api.put(`/applications/${applicationId}`, { status: backendStatus });
    } catch (err) {
      console.error("Error updating application status:", err);
      alert(err.response?.data?.message || "Failed to update status on server.");
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination } = result;

    if (source.droppableId === destination.droppableId) {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);

      setColumns({ ...columns, [source.droppableId]: { ...column, items: copiedItems } });
    } else {
      const sourceCol = columns[source.droppableId];
      const destCol = columns[destination.droppableId];
      const sourceItems = [...sourceCol.items];
      const destItems = [...destCol.items];

      const [removed] = sourceItems.splice(source.index, 1);
      
      let newStatus = 'New';
      if (destination.droppableId === 'review') newStatus = 'Under Review';
      if (destination.droppableId === 'interview') newStatus = 'Interview';
      if (destination.droppableId === 'accepted') newStatus = 'Accepted';
      if (destination.droppableId === 'rejected') newStatus = 'Rejected';
      removed.status = newStatus;

      destItems.splice(destination.index, 0, removed);

      setColumns({
        ...columns,
        [source.droppableId]: { ...sourceCol, items: sourceItems },
        [destination.droppableId]: { ...destCol, items: destItems }
      });

      // Sync status change with DB
      updateStatusInDB(removed.id, newStatus);
    }
  };

  const handeAddApplication = (newApp) => {
    // Refresh list from API since Add modal should save to backend, or reload local list
    fetchMyApplications();
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Application Tracker</h1>
          <p className="text-dark-300 mt-1">Manage and track your opportunity applications.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-medium shadow-lg shadow-primary-500/25 shrink-0"
        >
          <FiPlus className="w-5 h-5" />
          Add Application
        </motion.button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass p-5 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <FiBriefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-dark-400 text-sm font-medium">Total Applications</p>
            <h3 className="text-2xl font-bold text-white">{totalApps}</h3>
          </div>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
            <FiClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-dark-400 text-sm font-medium">Pending / Interview</p>
            <h3 className="text-2xl font-bold text-white">{pendingApps}</h3>
          </div>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <FiCheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-dark-400 text-sm font-medium">Accepted</p>
            <h3 className="text-2xl font-bold text-white">{acceptedApps}</h3>
          </div>
        </div>
      </div>

      {/* Kanban Board Layout */}
      <div className="border-t border-white/5 pt-6">
        {loading ? (
          <div className="text-center py-20 text-dark-400">Loading applications tracking board...</div>
        ) : (
          <KanbanBoard columns={columns} onDragEnd={onDragEnd} />
        )}
      </div>

      {/* Modals */}
      <AddApplicationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handeAddApplication}
      />

    </div>
  );
};

export default TrackerPage;

