import React, { useState, useEffect } from 'react';

const ClipboardList: React.FC = () => {
  const [currentClipboard, setCurrentClipboard] = useState<string>('');
  const [copyMessage, setCopyMessage] = useState<string>('');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const refreshClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          setCurrentClipboard(text);
          setLastUpdate(new Date());
        }
      }
    } catch (err) {
      console.log('Failed to read clipboard:', err);
    }
  };

  useEffect(() => {
    refreshClipboard();
    
    // 2초마다 클립보드 체크
    const interval = setInterval(refreshClipboard, 2000);
    
    // 포커스 시 즉시 체크
    const handleFocus = () => {
      refreshClipboard();
    };
    
    window.addEventListener('focus', handleFocus);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopyMessage('복사되었습니다!');
        setTimeout(() => setCopyMessage(''), 2000);
      }
    } catch (err) {
      console.log('Failed to copy to clipboard:', err);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      padding: '20px',
      marginTop: '24px',
      color: 'white',
      boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '16px' 
      }}>
        <h2 style={{ 
          margin: 0, 
          fontSize: '20px', 
          fontWeight: '600',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          Current Clipboard
        </h2>
        <button 
          onClick={refreshClipboard}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '8px',
            padding: '8px 12px',
            color: 'white',
            cursor: 'pointer',
            fontSize: '12px',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
          }}
        >
          🔄 새로고침
        </button>
      </div>
      
      {copyMessage && (
        <div style={{
          background: 'rgba(0, 255, 0, 0.2)',
          border: '1px solid rgba(0, 255, 0, 0.4)',
          borderRadius: '8px',
          padding: '8px',
          marginBottom: '16px',
          textAlign: 'center',
          fontSize: '14px'
        }}>
          {copyMessage}
        </div>
      )}

      <div style={{
        maxHeight: '200px',
        overflowY: 'auto',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '10px',
        padding: '10px',
        background: 'rgba(255, 255, 255, 0.05)'
      }}>
        {currentClipboard ? (
          <div 
            onClick={() => copyToClipboard(currentClipboard)}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              padding: '16px',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ 
              fontSize: '14px', 
              lineHeight: '1.5',
              marginBottom: '8px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              maxHeight: '100px',
              overflow: 'hidden'
            }}>
              {currentClipboard.length > 200 
                ? currentClipboard.substring(0, 200) + '...' 
                : currentClipboard
              }
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              fontSize: '12px',
              opacity: 0.8
            }}>
              <span>클릭하여 복사</span>
              <span>{lastUpdate.toLocaleTimeString()}</span>
            </div>
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            opacity: 0.7, 
            padding: '20px',
            fontStyle: 'italic' 
          }}>
            클립보드가 비어있습니다
          </div>
        )}
      </div>
    </div>
  );
};

export default ClipboardList;
