"""
Database management for storing anonymous analytics
"""

import sqlite3
import logging
from datetime import datetime
from typing import Dict, Any
from concurrent.futures import ThreadPoolExecutor
import asyncio

logger = logging.getLogger(__name__)

# Thread pool for blocking database operations
db_executor = ThreadPoolExecutor(max_workers=2)

class DatabaseManager:
    """Manages database operations for the symptoms checker"""
    
    def __init__(self, db_path: str = "health_analytics.db"):
        self.db_path = db_path
        self._init_database()
    
    def _init_database(self):
        """Initialize database tables"""
        try:
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            
            # Create analyses table (completely anonymous)
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS analyses (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    analysis_id TEXT UNIQUE NOT NULL,
                    symptoms_count INTEGER NOT NULL,
                    analysis_time REAL NOT NULL,
                    top_condition TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            ''')
            
            # Create conditions statistics table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS condition_stats (
                    condition_name TEXT PRIMARY KEY,
                    occurrence_count INTEGER DEFAULT 0,
                    last_occurrence TIMESTAMP
                )
            ''')
            
            conn.commit()
            conn.close()
            logger.info("Database initialized successfully")
            
        except Exception as e:
            logger.error(f"Database initialization failed: {e}")
            raise
    
    async def log_analysis(self, analysis_id: str, symptoms_count: int, 
                          analysis_time: float, top_condition: str):
        """Log an anonymous analysis session"""
        def _log():
            try:
                conn = sqlite3.connect(self.db_path)
                cursor = conn.cursor()
                
                # Insert analysis record
                cursor.execute('''
                    INSERT INTO analyses (analysis_id, symptoms_count, analysis_time, top_condition)
                    VALUES (?, ?, ?, ?)
                ''', (analysis_id, symptoms_count, analysis_time, top_condition))
                
                # Update condition statistics
                cursor.execute('''
                    INSERT INTO condition_stats (condition_name, occurrence_count, last_occurrence)
                    VALUES (?, 1, CURRENT_TIMESTAMP)
                    ON CONFLICT(condition_name) 
                    DO UPDATE SET 
                        occurrence_count = occurrence_count + 1,
                        last_occurrence = CURRENT_TIMESTAMP
                ''', (top_condition,))
                
                conn.commit()
                conn.close()
                
            except Exception as e:
                logger.error(f"Failed to log analysis: {e}")
        
        # Run blocking database operation in executor
        loop = asyncio.get_event_loop()
        await loop.run_in_executor(db_executor, _log)
    
    async def get_system_stats(self) -> Dict[str, Any]:
        """Get system statistics"""
        try:
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            
            # Total analyses
            cursor.execute('SELECT COUNT(*) FROM analyses')
            total_analyses = cursor.fetchone()[0]
            
            # Average symptoms
            cursor.execute('SELECT AVG(symptoms_count) FROM analyses')
            avg_symptoms = cursor.fetchone()[0] or 0
            
            # Most common condition
            cursor.execute('''
                SELECT condition_name 
                FROM condition_stats 
                ORDER BY occurrence_count DESC 
                LIMIT 1
            ''')
            most_common = cursor.fetchone()
            most_common_condition = most_common[0] if most_common else 'unknown'
            
            conn.close()
            
            return {
                'total_analyses': total_analyses,
                'average_symptoms': round(avg_symptoms, 1),
                'most_common_condition': most_common_condition
            }
            
        except Exception as e:
            logger.error(f"Failed to get system stats: {e}")
            return {}
    
    def is_connected(self) -> bool:
        """Check if database is connected"""
        try:
            conn = sqlite3.connect(self.db_path)
            conn.close()
            return True
        except:
            return False
