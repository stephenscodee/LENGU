import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, Note } from '@/services/api';
import { Layout } from '@/components/Layout';
import { Trash2, Edit3, Clock } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const data = await api.getNotes();
      setNotes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async () => {
    const title = prompt(t('notes.title'), 'New Note');
    const content = prompt(t('notes.content'), 'Content here...');
    if (title && content) {
      await api.createNote(title, content);
      fetchNotes();
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(t('common.delete') + '?')) {
      await api.deleteNote(id);
      fetchNotes();
    }
  };

  return (
    <Layout onAddNote={handleAddNote}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade">
        {notes.length === 0 && !loading && (
          <div className="col-span-full text-center py-20 text-text-muted italic">
            {t('common.no_notes')}
          </div>
        )}
        
        {notes.map((note) => (
          <div 
            key={note.id} 
            className="glass-card p-6 cursor-pointer hover:border-indigo-500 transition-all group relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold line-clamp-1">{note.title}</h3>
              <button 
                onClick={(e) => handleDelete(note.id, e)}
                className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 rounded-lg transition-all"
              >
                <Trash2 size={16} className="text-red-400" />
              </button>
            </div>
            <p className="text-text-muted line-clamp-3 mb-4">{note.content}</p>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-auto">
              <Clock size={12} />
              {new Date(note.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};
