import type { ClassContext, Student, StudentStudyStatus } from '@/lib/types';

interface OverviewTabProps {
  classContext: ClassContext;
  students: Student[];
}

function statusMetadata(status: StudentStudyStatus): { label: string; className: string } {
  if (status === 'falling') {
    return { label: 'FALLING BEHIND', className: 'falling' };
  }

  if (status === 'track') {
    return { label: 'ON TRACK', className: 'track' };
  }

  return { label: 'HIGH PERFORMER', className: 'high' };
}

export function OverviewTab({ classContext, students }: OverviewTabProps) {
  return (
    <section className="tab-panel" role="tabpanel" aria-label="Overview">
      <div className="overview-grid-top">
        <article className="card class-card">
          <div className="class-chip">{classContext.name}</div>
          <dl className="class-details">
            <div className="class-detail-row">
              <dt>Subject:</dt>
              <dd>{classContext.subject}</dd>
            </div>
            <div className="class-detail-row">
              <dt>Start date:</dt>
              <dd>January 23, 2026</dd>
            </div>
            <div className="class-detail-row">
              <dt>Students:</dt>
              <dd>23</dd>
            </div>
            <div className="class-detail-row">
              <dt>Grade:</dt>
              <dd>{classContext.grade}</dd>
            </div>
          </dl>
          <button className="outline-inverse" type="button">
            Edit class
          </button>
        </article>

        <article className="card status-card">
          <h2>Student study status</h2>
          <div className="status-content">
            <div className="donut-wrap" aria-hidden>
              <div className="donut-chart" />
            </div>
            <ul className="legend-list">
              <li>
                <span className="legend-dot high" />0 High performers
              </li>
              <li>
                <span className="legend-dot track" />3 On-track
              </li>
              <li>
                <span className="legend-dot behind" />20 Falling behind
              </li>
              <li>
                <span className="legend-dot inactive" />0 Inactive
              </li>
            </ul>
          </div>
        </article>
      </div>

      <div className="overview-grid-middle">
        <article className="card insights-card">
          <div className="card-header-row">
            <h2>Class insights</h2>
            <button className="header-select" type="button">
              Improvement
            </button>
          </div>
          <div className="insight-bars">
            <div className="insight-row">
              <span>6+ units</span>
              <div className="track">
                <div className="bar" style={{ width: '0%' }} />
              </div>
              <strong>0%</strong>
            </div>
            <div className="insight-row">
              <span>5 units</span>
              <div className="track">
                <div className="bar" style={{ width: '0%' }} />
              </div>
              <strong>0%</strong>
            </div>
            <div className="insight-row">
              <span>4 units</span>
              <div className="track">
                <div className="bar" style={{ width: '0%' }} />
              </div>
              <strong>0%</strong>
            </div>
            <div className="insight-row">
              <span>3 units</span>
              <div className="track">
                <div className="bar" style={{ width: '0%' }} />
              </div>
              <strong>0%</strong>
            </div>
            <div className="insight-row">
              <span>2 units</span>
              <div className="track">
                <div className="bar" style={{ width: '0%' }} />
              </div>
              <strong>0%</strong>
            </div>
            <div className="insight-row">
              <span>1 unit</span>
              <div className="track">
                <div className="bar" style={{ width: '13%' }} />
              </div>
              <strong>13%</strong>
            </div>
            <div className="insight-row">
              <span>&lt; 1 unit</span>
              <div className="track">
                <div className="bar" style={{ width: '60.9%' }} />
              </div>
              <strong>60.9%</strong>
            </div>
            <div className="insight-row">
              <span>&lt; 1 lesson</span>
              <div className="track">
                <div className="bar" style={{ width: '26.1%' }} />
              </div>
              <strong>26.1%</strong>
            </div>
          </div>
        </article>

        <article className="card addi-card">
          <div className="card-header-row">
            <h2>Addi&apos;s actions</h2>
            <div className="addi-filters">
              <button className="header-pill is-active" type="button">
                10 To-do
              </button>
              <button className="header-pill" type="button">
                0 Seen
              </button>
            </div>
          </div>
          <div className="addi-list">
            <div className="addi-item">
              <p className="addi-title">VICTOR HUGO DE SOUZA CORREA has not completed an activity recently.</p>
              <p className="addi-copy">Check in to see if there is any problem.</p>
            </div>
            <div className="addi-item">
              <p className="addi-title">LUAN RICARTE DE FARIA FERREIRA has not completed an activity recently.</p>
              <p className="addi-copy">Check in to see if there is any problem.</p>
            </div>
            <div className="addi-item">
              <p className="addi-title">ALEF GABRIEL FERREIRA DE LACERDA has not completed an activity recently.</p>
              <p className="addi-copy">Check in to see if there is any problem.</p>
            </div>
          </div>
        </article>
      </div>

      <article className="card student-table-card">
        <table className="student-table" aria-label="Student list">
          <thead>
            <tr>
              <th>Student name</th>
              <th>Study status</th>
              <th>Level</th>
              <th>Last completed</th>
              <th>Lessons</th>
              <th>Study time</th>
              <th>Last seen</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const status = statusMetadata(student.studyStatus);
              return (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>
                    <span className={`status-pill ${status.className}`}>{status.label}</span>
                  </td>
                  <td>{student.level}</td>
                  <td>{student.lastCompleted}</td>
                  <td>{student.lessons}</td>
                  <td>{student.studyTime}</td>
                  <td>{student.lastSeen}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </article>
    </section>
  );
}
