import React, { useEffect, useState } from 'react';
import { getNotes, saveNote, deleteNote, deleteMultipleNotes } from '../../utils/storage';
import { Note } from '../../types';

// 스크롤바 스타일을 위한 CSS 추가
const scrollbarStyles = `
  .note-content::-webkit-scrollbar {
    width: 6px;
  }
  .note-content::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
  }
  .note-content::-webkit-scrollbar-thumb {
    background: rgba(79, 172, 254, 0.4);
    border-radius: 3px;
  }
  .note-content::-webkit-scrollbar-thumb:hover {
    background: rgba(79, 172, 254, 0.6);
  }
`;

const Notes: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState<string>('');
  const [selectedNotes, setSelectedNotes] = useState<Set<string>>(new Set());

  // 스타일 시트를 head에 추가
  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = scrollbarStyles;
    document.head.appendChild(styleSheet);
    
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  useEffect(() => {
    const domain = window.location.hostname;
    const savedNotes = getNotes(domain);
    // Date 문자열을 Date 객체로 변환하고 최신순으로 정렬
    const notesWithDates = savedNotes.map(note => ({
      ...note,
      createdAt: new Date(note.createdAt)
    })).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    setNotes(notesWithDates);
  }, []);

  const handleAddNote = () => {
    if (newNote.trim()) {
      const domain = window.location.hostname;
      const newNoteObj: Note = {
        id: Date.now().toString(),
        content: newNote,
        domain: domain,
        createdAt: new Date()
      };
      // 새로운 노트를 배열의 맨 앞에 추가 (최신순)
      const updatedNotes = [newNoteObj, ...notes];
      setNotes(updatedNotes);
      saveNote(domain, newNoteObj);
      setNewNote('');
    }
  };

  const handleDeleteNote = (index: number) => {
    const domain = window.location.hostname;
    const noteToDelete = notes[index];
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
    // storage에서도 실제로 삭제
    deleteNote(domain, noteToDelete.id);
  };

  const handleToggleSelect = (noteId: string) => {
    const newSelected = new Set(selectedNotes);
    if (newSelected.has(noteId)) {
      newSelected.delete(noteId);
    } else {
      newSelected.add(noteId);
    }
    setSelectedNotes(newSelected);
  };

  const handleBulkDelete = () => {
    if (selectedNotes.size > 0) {
      if (window.confirm(`${selectedNotes.size}개의 노트를 삭제하시겠습니까?`)) {
        const domain = window.location.hostname;
        const updatedNotes = notes.filter(note => !selectedNotes.has(note.id));
        setNotes(updatedNotes);
        setSelectedNotes(new Set());
        // storage에서도 실제로 삭제
        deleteMultipleNotes(domain, Array.from(selectedNotes));
      }
    }
  };

  const handleSelectAll = () => {
    if (selectedNotes.size === notes.length) {
      setSelectedNotes(new Set());
    } else {
      setSelectedNotes(new Set(notes.map(note => note.id)));
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      borderRadius: '16px',
      padding: '20px',
      marginTop: '24px',
      color: 'white',
      boxShadow: '0 8px 32px rgba(79, 172, 254, 0.3)'
    }}>
      <h2 style={{ 
        margin: '0 0 16px 0', 
        fontSize: '20px', 
        fontWeight: '600',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        Notes
      </h2>
      
      <div style={{ marginBottom: '16px' }}>
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleAddNote();
            }
          }}
          placeholder="Write a new note... (Press Enter to add, Shift+Enter for new line)"
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '12px',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: '#333',
            fontSize: '14px',
            resize: 'vertical',
            marginBottom: '10px'
          }}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handleAddNote}
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#4facfe',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
              flex: 1
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Add Note
          </button>
          
          {notes.length > 0 && (
            <button 
              onClick={handleSelectAll}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '8px',
                padding: '10px 16px',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {selectedNotes.size === notes.length ? '전체 해제' : '전체 선택'}
            </button>
          )}
          
          {selectedNotes.size > 0 && (
            <button 
              onClick={handleBulkDelete}
              style={{
                background: 'rgba(255, 0, 0, 0.3)',
                color: 'white',
                border: '1px solid rgba(255, 0, 0, 0.5)',
                borderRadius: '8px',
                padding: '10px 16px',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              삭제 ({selectedNotes.size})
            </button>
          )}
        </div>
      </div>
      
      <div style={{ 
        maxHeight: '300px', 
        overflowY: 'auto',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '10px',
        padding: '10px',
        background: 'rgba(255, 255, 255, 0.05)'
      }}>
        {notes.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            opacity: 0.7, 
            padding: '20px',
            fontStyle: 'italic' 
          }}>
            No notes yet. Add your first note above!
          </div>
        ) : (
          <div>
            {notes.map((note, index) => (
              <div 
                key={note.id}
                style={{
                  background: selectedNotes.has(note.id) 
                    ? 'rgba(255, 255, 255, 0.9)' 
                    : 'rgba(255, 255, 255, 0.85)',  // 더 밝은 배경으로 가독성 향상
                  padding: '16px',
                  margin: '12px 0',
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)',
                  border: selectedNotes.has(note.id)
                    ? '2px solid rgba(79, 172, 254, 0.6)'
                    : '1px solid rgba(255, 255, 255, 0.3)',
                  transition: 'all 0.2s',
                  position: 'relative',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                }}
                onMouseEnter={(e) => {
                  if (!selectedNotes.has(note.id)) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                  }
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  if (!selectedNotes.has(note.id)) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.85)';
                  }
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  width: '16px',
                  height: '16px'
                }}>
                  <input
                    type="checkbox"
                    checked={selectedNotes.has(note.id)}
                    onChange={() => handleToggleSelect(note.id)}
                    style={{
                      width: '16px',
                      height: '16px',
                      cursor: 'pointer'
                    }}
                  />
                </div>
                
                <div 
                  className="note-content"
                  style={{ 
                    fontSize: '14px', 
                    lineHeight: '1.5',
                    marginBottom: '8px',
                    marginLeft: '32px',
                    whiteSpace: 'pre-wrap',
                    color: '#2c3e50',  // 어두운 색상으로 변경하여 가독성 향상
                    fontWeight: '500',
                    maxHeight: '120px',  // 최대 높이 설정
                    overflowY: 'auto',   // 세로 스크롤 활성화
                    overflowX: 'hidden', // 가로 스크롤 숨김
                    wordWrap: 'break-word',  // 긴 단어 줄바꿈
                    wordBreak: 'break-word', // 단어 분리
                    paddingRight: '8px',     // 스크롤바 공간 확보
                    marginRight: '8px'
                  }}
                >
                  {note.content}
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginLeft: '32px'
                }}>
                  <small style={{ opacity: 0.7, fontSize: '12px', color: '#34495e' }}>
                    {note.createdAt.toLocaleString()}
                  </small>
                  <button 
                    onClick={() => handleDeleteNote(index)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '12px',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 0, 0, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;