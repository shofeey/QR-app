import * as SQLite from 'expo-sqlite';
export type AttendanceRecord = {
  id: number;
  studentId: string;
  eventId: string;
  eventTitle: string;
  scannedAt: string;
};

type QRData = {
  v: number;
  event: {
    id: string;
    title: string;
    start?: string;
    end?: string;
  };
};

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('attendance.db');
  }

  return databasePromise;
}

async function initializeDatabase() {
  const db = await getDatabase();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id TEXT NOT NULL,
      event_id TEXT NOT NULL,
      event_title TEXT NOT NULL,
      scanned_at TEXT NOT NULL,
      UNIQUE(student_id, event_id)
    );
  `);

  return db;
}

export async function registerAttendance(
  qrText: string,
  studentId: string
): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    const db = await initializeDatabase();

    let qr: QRData;

    // Convert QR text into JSON
    try {
      qr = JSON.parse(qrText);
    } catch {
      return {
        success: false,
        message: 'Invalid QR code.',
      };
    }

    // Validate QR version and event
    if (
      qr?.v !== 1 ||
      !qr?.event ||
      !qr.event.id ||
      !qr.event.title
    ) {
      return {
        success: false,
        message: 'Invalid QR code.',
      };
    }

    // Check if event has already ended
    if (qr.event.end) {
      const endTime = new Date(qr.event.end);

      if (isNaN(endTime.getTime())) {
        return {
          success: false,
          message: 'Invalid QR code.',
        };
      }

      if (endTime.getTime() < Date.now()) {
        return {
          success: false,
          message: 'Event has already ended.',
        };
      }
    }

    // Check for duplicate attendance
    const existing = await db.getFirstAsync<{
      id: number;
    }>(
      `
      SELECT id
      FROM attendance
      WHERE student_id = ? AND event_id = ?
      `,
      [studentId, qr.event.id]
    );

    if (existing) {
      return {
        success: false,
        message: 'Already registered.',
      };
    }

    // Save attendance
    await db.runAsync(
      `
      INSERT INTO attendance
      (student_id, event_id, event_title, scanned_at)
      VALUES (?, ?, ?, ?)
      `,
      [
        studentId,
        qr.event.id,
        qr.event.title,
        new Date().toISOString(),
      ]
    );

    return {
      success: true,
      message: 'Attendance recorded!',
    };
  } catch (error) {
    console.error('Attendance registration error:', error);

    return {
      success: false,
      message: 'Failed to record attendance.',
    };
  }
}

export async function getAttendanceHistory(
  studentId: string
): Promise<AttendanceRecord[]> {
  const db = await initializeDatabase();

  const rows = await db.getAllAsync<{
    id: number;
    student_id: string;
    event_id: string;
    event_title: string;
    scanned_at: string;
  }>(
    `
    SELECT
      id,
      student_id,
      event_id,
      event_title,
      scanned_at
    FROM attendance
    WHERE student_id = ?
    ORDER BY scanned_at DESC
    `,
    [studentId]
  );

  return rows.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    eventId: row.event_id,
    eventTitle: row.event_title,
    scannedAt: row.scanned_at,
  }));
}