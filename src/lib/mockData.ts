import type { ClassContext, DashboardMockState, Student } from '@/lib/types';

const classContext: ClassContext = {
  id: '3c',
  name: '3 C',
  subject: 'English',
  grade: '12',
  startDate: '2026-01-23'
};

const baseStudents: Omit<Student, 'present' | 'picks'>[] = [
  { id: 's1', name: 'Alef Gabriel Ferreira', studyStatus: 'falling', level: '1', lastCompleted: 'Unit 1 - Lesson 1', lessons: 1, studyTime: '0h 38m', lastSeen: '3 weeks' },
  { id: 's2', name: 'Camilla Pereira de Jesus', studyStatus: 'falling', level: '1', lastCompleted: 'Unit 1 - Lesson 3', lessons: 3, studyTime: '2h 20m', lastSeen: '2 days' },
  { id: 's3', name: 'Victor Hugo Souza Correa', studyStatus: 'falling', level: '2', lastCompleted: 'Unit 2 - Lesson 1', lessons: 4, studyTime: '3h 05m', lastSeen: '5 days' },
  { id: 's4', name: 'Luan Ricarte Faria Ferreira', studyStatus: 'falling', level: '1', lastCompleted: 'Unit 1 - Lesson 2', lessons: 2, studyTime: '1h 48m', lastSeen: '1 week' },
  { id: 's5', name: 'Miguel Rocha Almeida', studyStatus: 'track', level: '2', lastCompleted: 'Unit 2 - Lesson 4', lessons: 6, studyTime: '4h 16m', lastSeen: '1 day' },
  { id: 's6', name: 'Ana Clara Bezerra', studyStatus: 'track', level: '3', lastCompleted: 'Unit 3 - Lesson 2', lessons: 9, studyTime: '6h 12m', lastSeen: '8 hours' },
  { id: 's7', name: 'Giovana Mendes', studyStatus: 'track', level: '3', lastCompleted: 'Unit 3 - Lesson 4', lessons: 10, studyTime: '6h 58m', lastSeen: '3 hours' },
  { id: 's8', name: 'Bruno Martins', studyStatus: 'falling', level: '1', lastCompleted: 'Unit 1 - Lesson 1', lessons: 1, studyTime: '0h 41m', lastSeen: '2 weeks' },
  { id: 's9', name: 'Daniela Araujo', studyStatus: 'high', level: '4', lastCompleted: 'Unit 4 - Lesson 3', lessons: 14, studyTime: '9h 05m', lastSeen: 'today' },
  { id: 's10', name: 'Pedro Henrique Silva', studyStatus: 'falling', level: '2', lastCompleted: 'Unit 2 - Lesson 2', lessons: 5, studyTime: '3h 10m', lastSeen: '4 days' },
  { id: 's11', name: 'Sofia Tavares', studyStatus: 'falling', level: '1', lastCompleted: 'Unit 1 - Lesson 2', lessons: 2, studyTime: '1h 32m', lastSeen: '9 days' },
  { id: 's12', name: 'Marcos Vinicius', studyStatus: 'falling', level: '1', lastCompleted: 'Unit 1 - Lesson 1', lessons: 1, studyTime: '0h 54m', lastSeen: '10 days' }
];

export function createInitialState(): DashboardMockState {
  return {
    activeTab: 'overview',
    classContext,
    tools: {
      atmosphere: {
        preset: 'soft-rain',
        isPlaying: false,
        volume: 0.5,
        endChimeEnabled: true
      },
      noise: {
        running: false,
        permission: 'not_requested',
        level: 0
      },
      selector: {
        selectedStudentId: null,
        pool: [],
        cyclePickedIds: [],
        isPicking: false
      },
      timer: {
        durationSec: 300,
        remainingSec: 300,
        isRunning: false,
        targetEndAt: null,
        linkedAtmosphere: true,
        lastFinishedAt: null
      }
    },
    students: baseStudents.map((student) => ({ ...student, present: true, picks: 0 }))
  };
}
