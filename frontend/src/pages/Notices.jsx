import React, { useState, useEffect } from 'react';
import RichTextEditor from '../components/RichTextEditor';
import EmojiPicker from 'emoji-picker-react';
import { noticesAPI, usersAPI, batchesAPI } from '../utils/api';
import { Plus, Bell, Trash2, Edit, AlertCircle, Calendar, Megaphone, GraduationCap, Clock, Users, Smile, Paperclip, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { t } from '../utils/translations';

const NoticeForm = ({ onSubmit, onCancel, batches, students, editingNotice = null }) => {
  const [formData, setFormData] = useState({
    title: editingNotice?.title || '',
    message: editingNotice?.message || '',
    recipients: editingNotice?.recipients || '',
    targetBatch: editingNotice?.targetBatch?._id || '',
    targetStudent: editingNotice?.targetStudent?._id || '',
    priority: editingNotice?.priority || 'normal',
    category: editingNotice?.category || 'general'
  });
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);



  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const onEmojiClick = (emojiObject) => {
    setFormData({ ...formData, message: formData.message + emojiObject.emoji });
    setShowEmojiPicker(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('title')} *</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder={t('enterNoticeTitle')}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('priority')} *</label>
          <select
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          >
            <option value="normal">{t('normal')}</option>
            <option value="important">{t('important')}</option>
            <option value="urgent">{t('urgent')}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('category')} *</label>
          <select
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="general">{t('general')}</option>
            <option value="announcement">{t('announcement')}</option>
            <option value="deadline">{t('deadline')}</option>
            <option value="event">{t('event')}</option>
            <option value="exam">{t('exam')}</option>
            <option value="holiday">{t('holiday')}</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('sendTo')} *</label>
          <select
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={formData.recipients}
            onChange={(e) => setFormData({ ...formData, recipients: e.target.value, targetBatch: '', targetStudent: '' })}
          >
            <option value="">{t('selectRecipients')}</option>
            <option value="all_students">{t('allStudents')}</option>
            <option value="batch">{t('specificBatch')}</option>
            <option value="individual">{t('individualStudent')}</option>
          </select>
        </div>
      </div>

      {formData.recipients === 'batch' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('selectBatch')} *</label>
          <select
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={formData.targetBatch}
            onChange={(e) => setFormData({ ...formData, targetBatch: e.target.value })}
          >
            <option value="">{t('chooseBatch')}</option>
            {batches.map(batch => (
              <option key={batch._id} value={batch._id}>{batch.name}</option>
            ))}
          </select>
        </div>
      )}

      {formData.recipients === 'individual' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('selectStudent')} *</label>
          <select
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={formData.targetStudent}
            onChange={(e) => setFormData({ ...formData, targetStudent: e.target.value })}
          >
            <option value="">{t('chooseStudent')}</option>
            {students.map(student => (
              <option key={student._id} value={student._id}>{student.name} ({student.studentId})</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">{t('message')} *</label>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
            >
              <Smile className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
            >
              <Paperclip className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        {showEmojiPicker && (
          <div className="mb-4">
            <EmojiPicker onEmojiClick={onEmojiClick} height={300} />
          </div>
        )}
        
        <RichTextEditor
          value={formData.message}
          onChange={(value) => setFormData({ ...formData, message: value })}
          placeholder={t('enterNoticeMessage')}
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button type="button" onClick={onCancel} className="px-6 py-3 text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all">
          {t('cancel')}
        </button>
        <button type="submit" className="px-6 py-3 text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all">
          {editingNotice ? t('updateNotice') : t('sendNotice')}
        </button>
      </div>
    </form>
  );
};

const NoticeCard = ({ notice, onEdit, onDelete, onMarkRead, isRead, userRole }) => {
  const [expanded, setExpanded] = useState(false);
  
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'important': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'announcement': return <Megaphone className="h-4 w-4" />;
      case 'deadline': return <Clock className="h-4 w-4" />;
      case 'event': return <Calendar className="h-4 w-4" />;
      case 'exam': return <GraduationCap className="h-4 w-4" />;
      case 'holiday': return <Calendar className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const convertMarkdownToHtml = (text) => {
    if (!text) return '';
    
    let html = text
      // Escape HTML first
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Code blocks with syntax highlighting
      .replace(/```([a-zA-Z]*)?\n?([\s\S]*?)```/g, (match, lang, code) => {
        const language = lang ? ` data-lang="${lang}"` : '';
        return `<div class="relative"><pre class="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto my-4 font-mono text-sm border border-gray-700"${language}><code class="block">${code.trim()}</code></pre>${lang ? `<span class="absolute top-2 right-2 text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">${lang}</span>` : ''}</div>`;
      })
      // Inline code
      .replace(/`([^`]+)`/g, '<code class="bg-red-50 text-red-700 px-2 py-1 rounded font-mono text-sm border border-red-200">$1</code>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em class="italic text-gray-700">$1</em>')
      // Underline
      .replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, '<u class="underline decoration-2 underline-offset-2">$1</u>')
      // Strikethrough
      .replace(/~~(.*?)~~/g, '<del class="line-through text-gray-500 opacity-75">$1</del>')
      // Headers with better styling
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-200 flex items-center"><span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm mr-3">H3</span>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-gray-900 mt-6 mb-4 pb-3 border-b-2 border-gray-300 flex items-center"><span class="bg-green-100 text-green-800 px-2 py-1 rounded text-sm mr-3">H2</span>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-gray-900 mt-6 mb-4 pb-4 border-b-4 border-blue-500 flex items-center"><span class="bg-purple-100 text-purple-800 px-3 py-1 rounded text-sm mr-3">H1</span>$1</h1>')
      // Enhanced blockquotes
      .replace(/^&gt; (.*$)/gm, '<blockquote class="border-l-4 border-blue-500 bg-gradient-to-r from-blue-50 to-transparent pl-6 py-3 my-4 italic text-gray-700 rounded-r-lg shadow-sm relative"><div class="absolute left-2 top-2 text-blue-400 text-2xl font-bold">&ldquo;</div>$1</blockquote>')
      // Enhanced links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium border-b border-blue-300 hover:border-blue-500 transition-all duration-200" target="_blank" rel="noopener noreferrer">$1<svg class="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"></path><path d="M5 5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2v-1a1 1 0 10-2 0v1H5V7h1a1 1 0 000-2H5z"></path></svg></a>')
      // Enhanced lists
      .replace(/^- (.*$)/gm, '<li class="flex items-start mb-2 pl-2"><span class="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span><span class="text-gray-700">$1</span></li>')
      .replace(/^\d+\. (.*$)/gm, '<li class="flex items-start mb-2 pl-2"><span class="flex-shrink-0 bg-gray-200 text-gray-700 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">•</span><span class="text-gray-700">$1</span></li>')
      // Horizontal rule
      .replace(/^---$/gm, '<hr class="border-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-6">')
      // Paragraphs and line breaks
      .replace(/\n\n/g, '</p><p class="mb-4 text-gray-700 leading-relaxed">')
      .replace(/\n/g, '<br>');
    
    // Wrap lists
    html = html.replace(/(<li class="flex[^>]*>.*?<\/li>\s*)+/gs, '<ul class="space-y-1 my-4">$&</ul>');
    
    // Wrap in paragraph if not already wrapped
    if (!html.startsWith('<')) {
      html = '<p class="mb-4 text-gray-700 leading-relaxed">' + html + '</p>';
    }
    
    return html;
  };

  const truncateContent = (text, maxLength = 150) => {
    if (!text) return '';
    // Remove markdown formatting for truncation
    const plainText = text.replace(/[*_`#>\[\]()]/g, '');
    return plainText.length > maxLength ? plainText.substring(0, maxLength) + '...' : plainText;
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 ${
      notice.priority === 'urgent' ? 'border-l-red-500' : 
      notice.priority === 'important' ? 'border-l-orange-500' : 'border-l-blue-500'
    } ${!isRead ? 'ring-2 ring-blue-100' : ''}`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-xl ${
              notice.priority === 'urgent' ? 'bg-red-100 text-red-600' : 
              notice.priority === 'important' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
            }`}>
              {getCategoryIcon(notice.category)}
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className={`text-lg font-semibold ${!isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                  {notice.title}
                </h3>
                {!isRead && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getPriorityColor(notice.priority)}`}>
                  {notice.priority.charAt(0).toUpperCase() + notice.priority.slice(1)}
                </span>
                <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                  {notice.category.charAt(0).toUpperCase() + notice.category.slice(1)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {userRole === 'student' && (
              <button
                onClick={() => onMarkRead(notice._id)}
                className={`p-2 rounded-lg transition-all ${
                  isRead ? 'text-gray-400 hover:text-gray-600' : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
                }`}
                title={isRead ? t('markAsUnread') : t('markAsRead')}
              >
                {isRead ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            )}
            {userRole !== 'student' && (
              <>
                <button
                  onClick={() => onEdit(notice)}
                  className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all"
                  title={t('editNoticeTitle')}
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(notice._id)}
                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-all"
                  title={t('deleteNotice')}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mb-4">
          {expanded ? (
            <div 
              className="prose prose-sm max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: convertMarkdownToHtml(notice.message) }}
            />
          ) : (
            <p className="text-gray-600 leading-relaxed">
              {truncateContent(notice.message)}
            </p>
          )}
          
          {notice.message && notice.message.length > 150 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1 transition-all"
            >
              <span>{expanded ? t('showLess') : t('readMore')}</span>
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <span>{t('from')}: {notice.sentBy.name}</span>
            <span>•</span>
            <span>
              {t('to')}: {notice.recipients === 'all_students' ? t('allStudents') : 
                   notice.recipients === 'batch' ? `${t('batchPrefix')}${notice.targetBatch?.name}` :
                   `${t('studentPrefix')}${notice.targetStudent?.name}`}
            </span>
          </div>
          <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

const Notices = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [batches, setBatches] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [readNotices, setReadNotices] = useState(new Set());

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [noticesRes, batchesRes, studentsRes] = await Promise.all([
        noticesAPI.getNotices(),
        user.role !== 'student' ? batchesAPI.getBatches() : Promise.resolve({ data: { batches: [] } }),
        user.role !== 'student' ? usersAPI.getUsers({ role: 'student' }) : Promise.resolve({ data: { users: [] } })
      ]);
      
      const noticesData = Array.isArray(noticesRes.data.data) ? noticesRes.data.data : [];
      setNotices(noticesData);
      setBatches(batchesRes.data.batches || []);
      setStudents(studentsRes.data.users || []);
      
      // Set read status for student
      if (user.role === 'student') {
        const readIds = new Set();
        noticesData.forEach(notice => {
          if (notice.readBy?.some(read => read.user === user.id)) {
            readIds.add(notice._id);
          }
        });
        setReadNotices(readIds);
      }
    } catch (error) {
      console.error('Fetch data error:', error);
      setNotices([]);
      setBatches([]);
      setStudents([]);
      toast.error(t('failedToFetchData'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingNotice) {
        await noticesAPI.updateNotice(editingNotice._id, formData);
        toast.success(t('noticeUpdatedSuccess'));
      } else {
        await noticesAPI.createNotice(formData);
        toast.success(t('noticeSentSuccess'));
      }
      setShowModal(false);
      setEditingNotice(null);
      fetchData();
    } catch (error) {
      toast.error(editingNotice ? t('failedToUpdateNotice') : t('failedToSendNotice'));
    }
  };

  const handleEdit = (notice) => {
    setEditingNotice(notice);
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingNotice(null);
    setShowModal(true);
  };

  const handleDelete = async (noticeId) => {
    if (window.confirm(t('confirmDeleteNotice'))) {
      try {
        await noticesAPI.deleteNotice(noticeId);
        toast.success(t('noticeDeletedSuccess'));
        fetchData();
      } catch (error) {
        toast.error(t('failedToDeleteNotice'));
      }
    }
  };

  const handleMarkRead = async (noticeId) => {
    try {
      await noticesAPI.markAsRead(noticeId);
      const newReadNotices = new Set(readNotices);
      if (readNotices.has(noticeId)) {
        newReadNotices.delete(noticeId);
        toast.success(t('markedAsUnread'));
      } else {
        newReadNotices.add(noticeId);
        toast.success(t('markedAsRead'));
      }
      setReadNotices(newReadNotices);
    } catch (error) {
      toast.error(t('failedToUpdateReadStatus'));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('notices')}</h1>
            <p className="text-gray-600">
              {user.role === 'student' ? t('stayUpdated') : t('sendAndManageNotices')}
            </p>
          </div>
          {user.role !== 'student' && (
            <button
              onClick={handleCreate}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl mt-4 sm:mt-0"
            >
              <Plus className="h-5 w-5" />
              <span>{t('createNotice')}</span>
            </button>
          )}
        </div>

        {/* Stats Cards for Admin */}
        {user.role !== 'student' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Bell className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t('totalNotices')}</p>
                  <p className="text-2xl font-bold text-gray-900">{notices.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center">
                <div className="p-3 bg-red-100 rounded-xl">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t('urgent')}</p>
                  <p className="text-2xl font-bold text-gray-900">{notices.filter(n => n.priority === 'urgent').length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t('important')}</p>
                  <p className="text-2xl font-bold text-gray-900">{notices.filter(n => n.priority === 'important').length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-xl">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t('thisWeek')}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {notices.filter(n => new Date(n.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notices Grid */}
        <div className="space-y-6">
          {!Array.isArray(notices) || notices.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white rounded-2xl p-12 shadow-lg">
                <Bell className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('noNoticesAvailable')}</h3>
                <p className="text-gray-500">{t('checkBackLater')}</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {notices
                .sort((a, b) => {
                  // Sort by priority first, then by date
                  const priorityOrder = { urgent: 3, important: 2, normal: 1 };
                  if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                  }
                  return new Date(b.createdAt) - new Date(a.createdAt);
                })
                .map((notice) => (
                  <NoticeCard
                    key={notice._id}
                    notice={notice}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onMarkRead={handleMarkRead}
                    isRead={readNotices.has(notice._id)}
                    userRole={user.role}
                  />
                ))
              }
            </div>
          )}
        </div>

        <Modal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setEditingNotice(null);
          }}
          title={editingNotice ? t('editNotice') : t('createNewNotice')}
          size="lg"
        >
          <NoticeForm
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowModal(false);
              setEditingNotice(null);
            }}
            batches={batches}
            students={students}
            editingNotice={editingNotice}
          />
        </Modal>
      </div>
    </div>
  );
};

export default Notices;