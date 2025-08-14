import React, { useState, useEffect, useRef } from 'react';

const Timer: React.FC = () => {
    const [time, setTime] = useState<number>(0);
    const [isActive, setIsActive] = useState<boolean>(false);
    const [isCollapsed, setIsCollapsed] = useState<boolean>(true);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // localStorage에서 타이머 상태 복원
    useEffect(() => {
        const savedTime = localStorage.getItem('timer-time');
        const savedIsActive = localStorage.getItem('timer-active');
        const savedStartTime = localStorage.getItem('timer-start-time');

        if (savedTime) {
            const parsedTime = parseInt(savedTime);
            if (savedIsActive === 'true' && savedStartTime) {
                // 활성 상태였다면 경과 시간을 계산하여 복원
                const startTime = parseInt(savedStartTime);
                const now = Date.now();
                const elapsedSeconds = Math.floor((now - startTime) / 1000);
                setTime(parsedTime + elapsedSeconds);
                setIsActive(true);
            } else {
                setTime(parsedTime);
            }
        }
    }, []);

    // 타이머 상태를 localStorage에 저장
    useEffect(() => {
        localStorage.setItem('timer-time', time.toString());
        localStorage.setItem('timer-active', isActive.toString());
        if (isActive) {
            localStorage.setItem('timer-start-time', Date.now().toString());
        } else {
            localStorage.removeItem('timer-start-time');
        }
    }, [time, isActive]);

    // 타이머 실행
    useEffect(() => {
        if (isActive) {
            intervalRef.current = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isActive]);

    const handleStart = () => {
        setIsActive(true);
        localStorage.setItem('timer-start-time', Date.now().toString());
    };

    const handlePause = () => {
        setIsActive(false);
        localStorage.removeItem('timer-start-time');
    };

    const handleReset = () => {
        setIsActive(false);
        setTime(0);
        localStorage.removeItem('timer-start-time');
        localStorage.setItem('timer-time', '0');
    };

    const formatTime = (time: number) => {
        const hours = Math.floor(time / 3600);
        const minutes = Math.floor((time % 3600) / 60);
        const seconds = time % 60;
        
        if (hours > 0) {
            return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            boxShadow: '0 8px 32px rgba(255, 107, 107, 0.3)',
            color: 'white',
            textAlign: 'center'
        }}>
            <div 
                onClick={() => setIsCollapsed(!isCollapsed)}
                style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    cursor: 'pointer',
                    marginBottom: isCollapsed ? 0 : '16px'
                }}
            >
                <div>
                    <h2 style={{ 
                        margin: 0, 
                        fontSize: '18px', 
                        fontWeight: '600',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        Timer
                    </h2>
                    {isCollapsed && (
                        <div style={{
                            fontSize: '14px',
                            fontWeight: '500',
                            opacity: 0.9,
                            marginTop: '4px',
                            fontFamily: 'monospace'
                        }}>
                            {formatTime(time)}
                        </div>
                    )}
                </div>
                <span style={{ 
                    fontSize: '16px', 
                    fontWeight: 'bold',
                    transform: isCollapsed ? 'rotate(0deg)' : 'rotate(180deg)',
                    transition: 'transform 0.3s'
                }}>
                    ▼
                </span>
            </div>
            
            {!isCollapsed && (
                <>
                    <div style={{
                        fontSize: '32px',
                        fontWeight: '700',
                        fontFamily: 'monospace',
                        marginBottom: '20px',
                        textShadow: '0 4px 8px rgba(0,0,0,0.2)',
                        letterSpacing: '1px'
                    }}>
                        {formatTime(time)}
                    </div>
                    
                    <div style={{ 
                        display: 'flex', 
                        gap: '8px', 
                        justifyContent: 'center',
                        flexWrap: 'wrap'
                    }}>
                        <button 
                            onClick={handleStart}
                            disabled={isActive}
                            style={{
                                background: isActive ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.9)',
                                color: isActive ? 'rgba(255,255,255,0.7)' : '#ff6b6b',
                                border: 'none',
                                borderRadius: '8px',
                                padding: '8px 16px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: isActive ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s',
                                minWidth: '70px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                            }}
                        >
                            ▶️ Start
                        </button>
                        
                        <button 
                            onClick={handlePause}
                            disabled={!isActive}
                            style={{
                                background: !isActive ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.9)',
                                color: !isActive ? 'rgba(255,255,255,0.7)' : '#ff6b6b',
                                border: 'none',
                                borderRadius: '8px',
                                padding: '8px 16px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: !isActive ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s',
                                minWidth: '70px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                            }}
                        >
                            ⏸️ Pause
                        </button>
                        
                        <button 
                            onClick={handleReset}
                            style={{
                                background: 'rgba(255,255,255,0.9)',
                                color: '#ff6b6b',
                                border: 'none',
                                borderRadius: '8px',
                                padding: '8px 16px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                minWidth: '70px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-1px)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                            }}
                        >
                            🔄 Reset
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Timer;
